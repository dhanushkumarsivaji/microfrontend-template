/** Route paths — single source of truth for shell and remotes */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  LOGOUT: '/logout',
  DASHBOARD: '/dashboard',
  REMOTE_APP: '/remote-app',
  // Add more routes as you add remotes
} as const;

/** sessionStorage keys for auth tokens */
export const SESSION_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  ID_TOKEN: 'idToken',
  USER_PROFILE: 'userProfile',
} as const;

/** HTTP status codes used in interceptors */
export const HTTP_STATUS = {
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;
