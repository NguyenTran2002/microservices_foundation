import { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import type {
  AppState,
  AppAction,
  ServiceName,
  ServiceState,
  EndpointState,
  TutorialProgress,
} from '../types';
import {
  SERVICE_CONFIGS,
  checkServiceHealth,
  checkEndpoint,
  getServiceEndpoints,
} from '../services/api';

// localStorage key for tutorial progress
const STORAGE_KEY = 'stats-playground-tutorial-progress';

// Helper: Get the highest completed step index for a service
function getLastCompletedStep(completedSteps: number[]): number {
  if (!completedSteps || completedSteps.length === 0) {
    return -1;
  }
  return Math.max(...completedSteps);
}

// Helper: Load tutorial progress from localStorage
function loadTutorialProgress(): TutorialProgress | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);

    // Validate structure
    if (
      typeof parsed !== 'object' ||
      !parsed.currentService ||
      typeof parsed.currentStep !== 'number' ||
      !Array.isArray(parsed.completedServices) ||
      typeof parsed.completedSteps !== 'object' ||
      typeof parsed.hintsUsed !== 'object'
    ) {
      console.warn('Invalid tutorial progress in localStorage, using defaults');
      return null;
    }

    // Validate service name
    const validServices: ServiceName[] = ['stats-basic', 'stats-spread', 'stats-analysis'];
    if (!validServices.includes(parsed.currentService)) {
      parsed.currentService = 'stats-basic';
    }

    return parsed as TutorialProgress;
  } catch (e) {
    console.warn('Failed to parse tutorial progress from localStorage:', e);
    return null;
  }
}

// Helper: Save tutorial progress to localStorage
function saveTutorialProgress(tutorial: TutorialProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tutorial));
  } catch (e) {
    console.warn('Failed to save tutorial progress to localStorage:', e);
  }
}

// Initial state for a service
function createInitialServiceState(name: ServiceName): ServiceState {
  const config = SERVICE_CONFIGS[name];
  const endpoints: Record<string, EndpointState> = {};

  Object.keys(config.endpoints).forEach((endpoint) => {
    endpoints[endpoint] = { status: 'unknown' };
  });

  return {
    name,
    displayName: config.displayName,
    port: config.port,
    status: 'unknown',
    endpoints,
  };
}

// Initial app state
const initialState: AppState = {
  services: {
    'stats-basic': createInitialServiceState('stats-basic'),
    'stats-spread': createInitialServiceState('stats-spread'),
    'stats-analysis': createInitialServiceState('stats-analysis'),
  },
  tutorial: {
    currentService: 'stats-basic',
    currentStep: 0,
    completedServices: [],
    completedSteps: {
      'stats-basic': [],
      'stats-spread': [],
      'stats-analysis': [],
    },
    hintsUsed: {},
  },
  ui: {
    sidebarOpen: true,
    activeTab: 'welcome',
    celebrationShown: false,
  },
  testValues: [1, 2, 3, 4, 5],
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SERVICE_STATUS':
      return {
        ...state,
        services: {
          ...state.services,
          [action.service]: {
            ...state.services[action.service],
            status: action.status,
            error: action.error,
            lastChecked: new Date(),
          },
        },
      };

    case 'SET_ENDPOINT_STATUS':
      return {
        ...state,
        services: {
          ...state.services,
          [action.service]: {
            ...state.services[action.service],
            endpoints: {
              ...state.services[action.service].endpoints,
              [action.endpoint]: action.state,
            },
          },
        },
      };

    case 'SET_TUTORIAL_STEP':
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          currentStep: action.step,
        },
      };

    case 'SET_CURRENT_SERVICE':
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          currentService: action.service,
          currentStep: 0,
        },
      };

    case 'COMPLETE_STEP': {
      const existingSteps = state.tutorial.completedSteps[action.service] || [];
      if (existingSteps.includes(action.step)) {
        return state;
      }
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          completedSteps: {
            ...state.tutorial.completedSteps,
            [action.service]: [...existingSteps, action.step],
          },
        },
      };
    }

    case 'COMPLETE_SERVICE':
      if (state.tutorial.completedServices.includes(action.service)) {
        return state;
      }
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          completedServices: [...state.tutorial.completedServices, action.service],
        },
      };

    case 'USE_HINT':
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          hintsUsed: {
            ...state.tutorial.hintsUsed,
            [action.stepId]: true,
          },
        },
      };

    case 'SET_ACTIVE_TAB':
      return {
        ...state,
        ui: {
          ...state.ui,
          activeTab: action.tab,
        },
      };

    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        ui: {
          ...state.ui,
          sidebarOpen: !state.ui.sidebarOpen,
        },
      };

    case 'SHOW_CELEBRATION':
      return {
        ...state,
        ui: {
          ...state.ui,
          celebrationShown: action.show,
        },
      };

    case 'SET_TEST_VALUES':
      return {
        ...state,
        testValues: action.values,
      };

    case 'RESET_PROGRESS':
      localStorage.removeItem(STORAGE_KEY);
      return {
        ...initialState,
        services: state.services, // Keep service status
      };

    case 'HYDRATE_TUTORIAL_PROGRESS':
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          ...action.progress,
        },
      };

    case 'NAVIGATE_TO_TUTORIAL':
      return {
        ...state,
        tutorial: {
          ...state.tutorial,
          currentService: action.service,
          currentStep: action.step,
        },
        ui: {
          ...state.ui,
          activeTab: 'tutorial',
        },
      };

    default:
      return state;
  }
}

// Context types
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  checkService: (service: ServiceName) => Promise<void>;
  checkAllServices: () => Promise<void>;
  checkServiceEndpoints: (service: ServiceName) => Promise<void>;
  isServiceUnlocked: (service: ServiceName) => boolean;
  navigateToTutorial: (service: ServiceName, step?: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

// Polling intervals
const POLL_INTERVALS = {
  disconnected: 3000,
  unhealthy: 2000,
  healthy: 10000,
  unknown: 3000,
  checking: 5000,
} as const;

// Create initial state with localStorage hydration
function getInitialState(): AppState {
  const storedProgress = loadTutorialProgress();
  if (storedProgress) {
    return {
      ...initialState,
      tutorial: storedProgress,
    };
  }
  return initialState;
}

// Provider component
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, null, getInitialState);
  const pollTimeoutsRef = useRef<Record<ServiceName, ReturnType<typeof setTimeout> | null>>({
    'stats-basic': null,
    'stats-spread': null,
    'stats-analysis': null,
  });

  // Check a single service's health
  const checkService = useCallback(async (service: ServiceName) => {
    dispatch({ type: 'SET_SERVICE_STATUS', service, status: 'checking' });

    const result = await checkServiceHealth(service);
    dispatch({
      type: 'SET_SERVICE_STATUS',
      service,
      status: result.status,
      error: result.error,
    });

    // If healthy, also check endpoints
    if (result.status === 'healthy') {
      const endpoints = getServiceEndpoints(service);
      for (const endpoint of endpoints) {
        dispatch({
          type: 'SET_ENDPOINT_STATUS',
          service,
          endpoint,
          state: { status: 'checking' },
        });
        const endpointResult = await checkEndpoint(service, endpoint);
        dispatch({
          type: 'SET_ENDPOINT_STATUS',
          service,
          endpoint,
          state: endpointResult,
        });
      }
    }
  }, []);

  // Check all services
  const checkAllServices = useCallback(async () => {
    const services: ServiceName[] = ['stats-basic', 'stats-spread', 'stats-analysis'];
    await Promise.all(services.map(checkService));
  }, [checkService]);

  // Check specific service endpoints
  const checkServiceEndpoints = useCallback(async (service: ServiceName) => {
    const endpoints = getServiceEndpoints(service);
    for (const endpoint of endpoints) {
      dispatch({
        type: 'SET_ENDPOINT_STATUS',
        service,
        endpoint,
        state: { status: 'checking' },
      });
      const result = await checkEndpoint(service, endpoint);
      dispatch({
        type: 'SET_ENDPOINT_STATUS',
        service,
        endpoint,
        state: result,
      });
    }
  }, []);

  // Check if a service is unlocked based on linear progression
  // TEMPORARILY DISABLED: All services unlocked for testing
  const isServiceUnlocked = useCallback(
    (_service: ServiceName): boolean => {
      // if (service === 'stats-basic') return true;

      // const config = SERVICE_CONFIGS[service];
      // if (!config.requiredForUnlock) return true;

      // return state.tutorial.completedServices.includes(config.requiredForUnlock);

      // Temporary: unlock all services
      return true;
    },
    [state.tutorial.completedServices]
  );

  // Navigate to a specific tutorial service and step
  const navigateToTutorial = useCallback((service: ServiceName, step?: number) => {
    // If no step specified, go to last completed step (or 0 if none)
    const targetStep = step ?? Math.max(0, getLastCompletedStep(state.tutorial.completedSteps[service]));
    dispatch({ type: 'NAVIGATE_TO_TUTORIAL', service, step: targetStep });
  }, [state.tutorial.completedSteps]);

  // Save tutorial progress to localStorage whenever it changes
  useEffect(() => {
    saveTutorialProgress(state.tutorial);
  }, [state.tutorial]);

  // Set up polling for each service
  useEffect(() => {
    const services: ServiceName[] = ['stats-basic', 'stats-spread', 'stats-analysis'];

    const setupPolling = (service: ServiceName) => {
      const currentStatus = state.services[service].status;
      const interval = POLL_INTERVALS[currentStatus];

      // Clear existing timeout
      if (pollTimeoutsRef.current[service]) {
        clearTimeout(pollTimeoutsRef.current[service]!);
      }

      // Set up new polling
      pollTimeoutsRef.current[service] = setTimeout(async () => {
        await checkService(service);
        setupPolling(service); // Schedule next poll
      }, interval);
    };

    // Initial check and start polling
    services.forEach((service) => {
      checkService(service);
      setupPolling(service);
    });

    // Cleanup
    return () => {
      services.forEach((service) => {
        if (pollTimeoutsRef.current[service]) {
          clearTimeout(pollTimeoutsRef.current[service]!);
        }
      });
    };
  }, []); // Only run once on mount

  // Re-setup polling when service status changes
  useEffect(() => {
    const services: ServiceName[] = ['stats-basic', 'stats-spread', 'stats-analysis'];

    services.forEach((service) => {
      const currentStatus = state.services[service].status;
      if (currentStatus !== 'checking') {
        const interval = POLL_INTERVALS[currentStatus];

        if (pollTimeoutsRef.current[service]) {
          clearTimeout(pollTimeoutsRef.current[service]!);
        }

        pollTimeoutsRef.current[service] = setTimeout(() => {
          checkService(service);
        }, interval);
      }
    });
  }, [
    state.services['stats-basic'].status,
    state.services['stats-spread'].status,
    state.services['stats-analysis'].status,
    checkService,
  ]);

  const value: AppContextType = {
    state,
    dispatch,
    checkService,
    checkAllServices,
    checkServiceEndpoints,
    isServiceUnlocked,
    navigateToTutorial,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Convenience hooks
export function useServiceStatus(service: ServiceName) {
  const { state } = useApp();
  return state.services[service];
}

export function useTutorialProgress() {
  const { state, dispatch } = useApp();
  return {
    ...state.tutorial,
    setStep: (step: number) => dispatch({ type: 'SET_TUTORIAL_STEP', step }),
    setService: (service: ServiceName) =>
      dispatch({ type: 'SET_CURRENT_SERVICE', service }),
    completeStep: (service: ServiceName, step: number) =>
      dispatch({ type: 'COMPLETE_STEP', service, step }),
    completeService: (service: ServiceName) =>
      dispatch({ type: 'COMPLETE_SERVICE', service }),
    useHint: (stepId: string) => dispatch({ type: 'USE_HINT', stepId }),
  };
}

export function useUI() {
  const { state, dispatch } = useApp();
  return {
    ...state.ui,
    setActiveTab: (tab: AppState['ui']['activeTab']) =>
      dispatch({ type: 'SET_ACTIVE_TAB', tab }),
    toggleSidebar: () => dispatch({ type: 'TOGGLE_SIDEBAR' }),
    showCelebration: (show: boolean) =>
      dispatch({ type: 'SHOW_CELEBRATION', show }),
  };
}
