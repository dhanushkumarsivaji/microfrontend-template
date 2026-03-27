/// <reference types="react" />

// Module Federation: shell modules
declare module 'shell/acquireToken' {
  import type { AxiosInstance, AxiosError } from 'axios';
  export const getAccessToken: () => string | null;
  export const setAccessToken: (token: string) => void;
  export const clearTokens: () => void;
  export const handle401Retry: (
    instance: AxiosInstance,
    error: AxiosError,
    refreshFn?: () => Promise<string>,
  ) => Promise<unknown>;
}

declare module 'shell/ErrorBoundary' {
  import type { FallbackProps } from 'react-error-boundary';
  const ErrorFallback: React.ComponentType<FallbackProps>;
  export default ErrorFallback;
}

// Environment variables
declare const process: { env: NodeJS.ProcessEnv };
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: string;
    REACT_APP_ENV: string;
    REACT_APP_API_BASE_URL: string;
    REACT_APP_MICRO_APP_DOMAIN: string;
    REACT_APP_SHELL_DOMAIN: string;
  }
}
