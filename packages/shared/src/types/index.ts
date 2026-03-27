import type { NavigationBus } from '../navigation';

/** Metadata for an assigned micro-app */
export interface AppInfo {
  id: string;
  name: string;
  routeKey: string;
  path: string;
  icon?: string;
  isAssigned: boolean;
}

/** User profile from JWT token */
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

/** Auth tokens stored in sessionStorage */
export interface AuthTokens {
  accessToken: string;
  idToken?: string;
}

/** Props passed from shell to remote mount function */
export interface RemoteMountProps {
  /** DOM element to mount into */
  el: HTMLElement;
  /** Initial route path (relative to remote's base) */
  initialPath: string;
  /** Navigation bus for bidirectional shell ↔ remote routing */
  navigationBus: NavigationBus;
  /** Whether user is authenticated */
  isAuthenticated: boolean;
  /** App metadata */
  app?: AppInfo;
  /** User profile */
  user?: UserProfile;
}

/** Return value from remote mount function */
export interface RemoteMountReturn {
  /** Cleanup — unmounts React root and unsubscribes listeners */
  unmount: () => void;
}
