import type {
  ServiceName,
  ServiceConfig,
  EndpointState,
  ServiceStatus,
  ValuesRequest,
  PercentileRequest,
  SummaryResponse,
  HealthResponse,
} from '../types';

// Service configurations
export const SERVICE_CONFIGS: Record<ServiceName, ServiceConfig> = {
  'stats-basic': {
    name: 'stats-basic',
    displayName: 'Stats Basic',
    port: 8901,
    endpoints: {
      health: {
        method: 'GET',
        path: '/health',
      },
      mean: {
        method: 'POST',
        path: '/mean',
        testInput: { values: [1, 2, 3, 4, 5] },
        expectedResult: 3,
      },
      median: {
        method: 'POST',
        path: '/median',
        testInput: { values: [1, 2, 3, 4, 5] },
        expectedResult: 3,
      },
      mode: {
        method: 'POST',
        path: '/mode',
        testInput: { values: [1, 2, 2, 3, 4] },
        expectedResult: 2,
      },
    },
  },
  'stats-spread': {
    name: 'stats-spread',
    displayName: 'Stats Spread',
    port: 8902,
    requiredForUnlock: 'stats-basic',
    endpoints: {
      health: {
        method: 'GET',
        path: '/health',
      },
      min: {
        method: 'POST',
        path: '/min',
        testInput: { values: [3, 1, 4, 1, 5, 9] },
        expectedResult: 1,
      },
      max: {
        method: 'POST',
        path: '/max',
        testInput: { values: [3, 1, 4, 1, 5, 9] },
        expectedResult: 9,
      },
      range: {
        method: 'POST',
        path: '/range',
        testInput: { values: [3, 1, 4, 1, 5, 9] },
        expectedResult: 8,
      },
      std: {
        method: 'POST',
        path: '/std',
        testInput: { values: [2, 4, 4, 4, 5, 5, 7, 9] },
        expectedResult: 2,
        validateResult: (result, expected) => {
          if (typeof result !== 'number' || typeof expected !== 'number') return false;
          return Math.abs(result - expected) < 0.1;
        },
      },
    },
  },
  'stats-analysis': {
    name: 'stats-analysis',
    displayName: 'Stats Analysis',
    port: 8903,
    requiredForUnlock: 'stats-spread',
    endpoints: {
      health: {
        method: 'GET',
        path: '/health',
      },
      percentile: {
        method: 'POST',
        path: '/percentile',
        testInput: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], p: 50 },
        expectedResult: 5.5,
        validateResult: (result, expected) => {
          if (typeof result !== 'number' || typeof expected !== 'number') return false;
          return Math.abs(result - expected) < 0.5;
        },
      },
      outliers: {
        method: 'POST',
        path: '/outliers',
        testInput: { values: [1, 2, 3, 4, 5, 100] },
        expectedResult: [100],
        validateResult: (result, expected) => {
          if (!Array.isArray(result) || !Array.isArray(expected)) return false;
          return JSON.stringify(result.sort()) === JSON.stringify(expected.sort());
        },
      },
      summary: {
        method: 'POST',
        path: '/summary',
        testInput: { values: [1, 2, 3, 4, 5] },
        expectedResult: { count: 5, min: 1, max: 5, mean: 3, std: 1.41 },
        validateResult: (result, expected) => {
          if (typeof result !== 'object' || result === null) return false;
          const r = result as SummaryResponse;
          const e = expected as SummaryResponse;
          return (
            r.count === e.count &&
            r.min === e.min &&
            r.max === e.max &&
            Math.abs(r.mean - e.mean) < 0.1 &&
            Math.abs(r.std - e.std) < 0.2
          );
        },
      },
    },
  },
};

// Get base URL for a service
function getServiceUrl(service: ServiceName): string {
  const config = SERVICE_CONFIGS[service];
  return `http://localhost:${config.port}`;
}

// Check if a service's health endpoint responds
export async function checkServiceHealth(
  service: ServiceName
): Promise<{ status: ServiceStatus; error?: string }> {
  const url = `${getServiceUrl(service)}/health`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return { status: 'unhealthy', error: `HTTP ${response.status}` };
    }

    const data: HealthResponse = await response.json();

    if (data.status === 'ok') {
      return { status: 'healthy' };
    }

    return { status: 'unhealthy', error: 'Unexpected health response' };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return { status: 'disconnected', error: 'Request timed out' };
      }
      if (error.message.includes('fetch')) {
        return { status: 'disconnected', error: 'Service not reachable' };
      }
    }
    return { status: 'disconnected', error: 'Connection failed' };
  }
}

// Check a specific endpoint
export async function checkEndpoint(
  service: ServiceName,
  endpointName: string,
  customInput?: ValuesRequest | PercentileRequest
): Promise<EndpointState> {
  const config = SERVICE_CONFIGS[service];
  const endpoint = config.endpoints[endpointName];

  if (!endpoint) {
    return { status: 'error', error: 'Unknown endpoint' };
  }

  const url = `${getServiceUrl(service)}${endpoint.path}`;
  const input = customInput || endpoint.testInput;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      method: endpoint.method,
      headers: endpoint.method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
      body: endpoint.method === 'POST' ? JSON.stringify(input) : undefined,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (response.status === 404) {
      return { status: 'missing', error: 'Endpoint not found (404)' };
    }

    if (!response.ok) {
      return { status: 'error', error: `HTTP ${response.status}` };
    }

    const data = await response.json();

    // For health endpoint
    if (endpointName === 'health') {
      if (data.status === 'ok') {
        return { status: 'working', lastResult: data, lastChecked: new Date() };
      }
      return { status: 'wrong-format', lastResult: data, error: 'Expected {"status": "ok"}' };
    }

    // For summary endpoint (special case with multiple fields)
    if (endpointName === 'summary') {
      if (!data.count || !data.min || !data.max || !data.mean || !data.std) {
        return {
          status: 'wrong-format',
          lastResult: data,
          error: 'Missing required fields (count, min, max, mean, std)',
        };
      }
      if (endpoint.expectedResult && endpoint.validateResult) {
        const isCorrect = endpoint.validateResult(data, endpoint.expectedResult);
        return {
          status: isCorrect ? 'working' : 'wrong-result',
          lastResult: data,
          lastChecked: new Date(),
          error: isCorrect ? undefined : 'Result values are incorrect',
        };
      }
      return { status: 'working', lastResult: data, lastChecked: new Date() };
    }

    // For other endpoints, check for 'result' field
    if (!('result' in data)) {
      return {
        status: 'wrong-format',
        lastResult: data,
        error: 'Expected {"result": ...}',
      };
    }

    // Validate the result if we have expected value
    if (endpoint.expectedResult !== undefined) {
      let isCorrect: boolean;

      if (endpoint.validateResult) {
        isCorrect = endpoint.validateResult(data.result, endpoint.expectedResult);
      } else {
        // Default validation for numbers
        if (typeof data.result === 'number' && typeof endpoint.expectedResult === 'number') {
          isCorrect = Math.abs(data.result - endpoint.expectedResult) < 0.001;
        } else {
          isCorrect = JSON.stringify(data.result) === JSON.stringify(endpoint.expectedResult);
        }
      }

      return {
        status: isCorrect ? 'working' : 'wrong-result',
        lastResult: data,
        lastChecked: new Date(),
        error: isCorrect ? undefined : `Expected ${JSON.stringify(endpoint.expectedResult)}, got ${JSON.stringify(data.result)}`,
      };
    }

    return { status: 'working', lastResult: data, lastChecked: new Date() };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return { status: 'error', error: 'Request timed out' };
      }
    }
    return { status: 'error', error: 'Connection failed' };
  }
}

// Run a custom calculation
export async function runCalculation(
  service: ServiceName,
  endpoint: string,
  values: number[],
  extraParams?: Record<string, unknown>
): Promise<{ success: boolean; result?: unknown; error?: string }> {
  const serviceConfig = SERVICE_CONFIGS[service];
  const endpointConfig = serviceConfig.endpoints[endpoint];

  if (!endpointConfig) {
    return { success: false, error: 'Unknown endpoint' };
  }

  const url = `${getServiceUrl(service)}${endpointConfig.path}`;
  const body = { values, ...extraParams };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return { success: false, error: `HTTP ${response.status}` };
    }

    const data = await response.json();
    return { success: true, result: data };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Unknown error' };
  }
}

// Get all endpoint names for a service (excluding health)
export function getServiceEndpoints(service: ServiceName): string[] {
  const config = SERVICE_CONFIGS[service];
  return Object.keys(config.endpoints).filter((e) => e !== 'health');
}

// Check if a service is fully working (all endpoints pass)
export function isServiceComplete(
  endpoints: Record<string, { status: string }>
): boolean {
  const relevantEndpoints = Object.entries(endpoints).filter(
    ([name]) => name !== 'health'
  );
  return (
    relevantEndpoints.length > 0 &&
    relevantEndpoints.every(([, state]) => state.status === 'working')
  );
}

// Get completion percentage for a service
export function getServiceCompletion(
  endpoints: Record<string, { status: string }>
): number {
  const relevantEndpoints = Object.entries(endpoints).filter(
    ([name]) => name !== 'health'
  );
  if (relevantEndpoints.length === 0) return 0;

  const working = relevantEndpoints.filter(
    ([, state]) => state.status === 'working'
  ).length;

  return working / relevantEndpoints.length;
}

// Human-readable error messages
export function getErrorMessage(status: EndpointState['status'], error?: string): string {
  switch (status) {
    case 'unknown':
      return 'Not checked yet';
    case 'checking':
      return 'Checking...';
    case 'missing':
      return 'Endpoint not found. Have you added this route to main.py?';
    case 'wrong-format':
      return error || 'Response format is incorrect. Check your return statement.';
    case 'wrong-result':
      return error || 'Calculation is incorrect. Double-check your formula.';
    case 'error':
      return error || 'Something went wrong';
    case 'working':
      return 'Working correctly!';
    default:
      return 'Unknown status';
  }
}
