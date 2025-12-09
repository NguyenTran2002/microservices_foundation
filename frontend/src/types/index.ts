// Service Types
export type ServiceName = 'stats-basic' | 'stats-spread' | 'stats-analysis';

export type ServiceStatus =
  | 'unknown'
  | 'checking'
  | 'disconnected'
  | 'unhealthy'
  | 'healthy';

export type EndpointStatus =
  | 'unknown'
  | 'checking'
  | 'missing'
  | 'error'
  | 'wrong-format'
  | 'wrong-result'
  | 'working';

export interface EndpointState {
  status: EndpointStatus;
  lastResult?: unknown;
  error?: string;
  lastChecked?: Date;
}

export interface ServiceState {
  name: ServiceName;
  displayName: string;
  port: number;
  status: ServiceStatus;
  lastChecked?: Date;
  error?: string;
  endpoints: Record<string, EndpointState>;
}

// Tutorial Types
export type TutorialBlockType =
  | 'concept'
  | 'code'
  | 'command'
  | 'hint'
  | 'callout'
  | 'checkpoint';

export interface ConceptBlock {
  type: 'concept';
  icon: string;
  title: string;
  body: string;
  category: 'docker' | 'fastapi' | 'stats' | 'general';
}

export interface CodeBlock {
  type: 'code';
  language: string;
  code: string;
  filename?: string;
  highlights?: number[];     // Amber highlight for emphasis
  addedLines?: number[];     // Green diff lines (additions)
  removedLines?: number[];   // Red diff lines (removals)
}

export interface CommandBlock {
  type: 'command';
  command: string;
  description: string;
  output?: string;
}

export interface HintBlock {
  type: 'hint';
  hints: string[];
  solution?: string;
}

export interface CalloutBlock {
  type: 'callout';
  variant: 'info' | 'warning' | 'tip' | 'success';
  title?: string;
  content: string;
}

export interface CheckpointBlock {
  type: 'checkpoint';
  service: ServiceName;
  endpoints: string[];
  message: string;
}

export type TutorialBlock =
  | ConceptBlock
  | CodeBlock
  | CommandBlock
  | HintBlock
  | CalloutBlock
  | CheckpointBlock;

export interface TutorialStep {
  id: string;
  title: string;
  subtitle: string;
  content: TutorialBlock[];
}

export interface Tutorial {
  service: ServiceName;
  title: string;
  description: string;
  steps: TutorialStep[];
}

// App State Types
export interface TutorialProgress {
  currentService: ServiceName;
  currentStep: number;
  completedServices: ServiceName[];
  completedSteps: Record<ServiceName, number[]>;
  hintsUsed: Record<string, boolean>;
}

export type ActiveTab = 'welcome' | 'tutorial' | 'dashboard' | 'lab' | 'showcase';

export interface UIState {
  sidebarOpen: boolean;
  activeTab: ActiveTab;
  celebrationShown: boolean;
}

export interface AppState {
  services: Record<ServiceName, ServiceState>;
  tutorial: TutorialProgress;
  ui: UIState;
  testValues: number[];
}

// Action Types
export type AppAction =
  | { type: 'SET_SERVICE_STATUS'; service: ServiceName; status: ServiceStatus; error?: string }
  | { type: 'SET_ENDPOINT_STATUS'; service: ServiceName; endpoint: string; state: EndpointState }
  | { type: 'SET_TUTORIAL_STEP'; step: number }
  | { type: 'SET_CURRENT_SERVICE'; service: ServiceName }
  | { type: 'COMPLETE_STEP'; service: ServiceName; step: number }
  | { type: 'COMPLETE_SERVICE'; service: ServiceName }
  | { type: 'USE_HINT'; stepId: string }
  | { type: 'SET_ACTIVE_TAB'; tab: ActiveTab }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SHOW_CELEBRATION'; show: boolean }
  | { type: 'SET_TEST_VALUES'; values: number[] }
  | { type: 'RESET_PROGRESS' }
  | { type: 'HYDRATE_TUTORIAL_PROGRESS'; progress: TutorialProgress }
  | { type: 'NAVIGATE_TO_TUTORIAL'; service: ServiceName; step: number };

// API Types
export interface ValuesRequest {
  values: number[];
}

export interface PercentileRequest extends ValuesRequest {
  p: number;
}

export interface ResultResponse {
  result: number | number[];
}

export interface SummaryResponse {
  count: number;
  min: number;
  max: number;
  mean: number;
  std: number;
}

export interface HealthResponse {
  status: string;
}

// Endpoint Configuration
export interface EndpointConfig {
  method: 'GET' | 'POST';
  path: string;
  testInput?: ValuesRequest | PercentileRequest;
  expectedResult?: number | number[] | SummaryResponse;
  validateResult?: (result: unknown, expected: unknown) => boolean;
}

export interface ServiceConfig {
  name: ServiceName;
  displayName: string;
  port: number;
  endpoints: Record<string, EndpointConfig>;
  requiredForUnlock?: ServiceName;
}

// Visualization Types
export type ShowcaseMode = 'preview' | 'live';

export interface HistogramBin {
  min: number;
  max: number;
  count: number;
  values: number[];
}

export interface BoxPlotData {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  outliers: number[];
}

export interface Quartiles {
  q1: number;
  median: number;
  q3: number;
}

export interface ColumnStats {
  count: number;
  min: number;
  max: number;
  mean: number;
  median: number;
  mode: number | number[];
  std: number;
  quartiles: Quartiles;
  outliers: number[];
}
