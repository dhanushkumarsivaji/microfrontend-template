/// <reference types="react" />

// Module Federation remote declarations
declare module 'remoteApp/App' {
  import type { RemoteMountProps, RemoteMountReturn } from '@mfe/shared';
  export const mount: (props: RemoteMountProps) => RemoteMountReturn;
}

// Add more remote declarations as you add micro-apps:
// declare module 'dashboard/App' { ... }

// Environment variables
declare const process: { env: NodeJS.ProcessEnv };
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: string;
    REACT_APP_ENV: string;
    REACT_APP_TITLE: string;
    REACT_APP_MICRO_APP_DOMAIN: string;
    REACT_APP_CLIENT_ID: string;
    REACT_APP_AUTHORITY: string;
    REACT_APP_REDIRECT_URI: string;
    REACT_APP_API_BASE_URL: string;
  }
}
