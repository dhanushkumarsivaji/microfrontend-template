import { SESSION_KEYS, HTTP_STATUS } from '@mfe/shared';
import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

/**
 * Get the current access token from sessionStorage.
 * Exposed via Module Federation so remote apps can read tokens.
 */
export const getAccessToken = (): string | null => {
  return sessionStorage.getItem(SESSION_KEYS.ACCESS_TOKEN);
};

/**
 * Set the access token in sessionStorage.
 * Called by the shell after authentication.
 */
export const setAccessToken = (token: string): void => {
  sessionStorage.setItem(SESSION_KEYS.ACCESS_TOKEN, token);
};

/**
 * Clear all auth tokens from sessionStorage.
 */
export const clearTokens = (): void => {
  sessionStorage.removeItem(SESSION_KEYS.ACCESS_TOKEN);
  sessionStorage.removeItem(SESSION_KEYS.ID_TOKEN);
  sessionStorage.removeItem(SESSION_KEYS.USER_PROFILE);
};

/**
 * Handle 401 errors by refreshing the token and retrying.
 * Exposed via Module Federation for remote apps' axios interceptors.
 *
 * Usage in remote:
 *   import { handle401Retry } from 'shell/acquireToken';
 */
export const handle401Retry = async (
  instance: AxiosInstance,
  error: AxiosError,
  refreshFn?: () => Promise<string>,
): Promise<unknown> => {
  const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

  if (error.response?.status === HTTP_STATUS.UNAUTHORIZED && !originalRequest._retry) {
    originalRequest._retry = true;

    try {
      // If a refresh function is provided (e.g., MSAL silent token), use it
      if (refreshFn) {
        const newToken = await refreshFn();
        setAccessToken(newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return instance(originalRequest);
      }

      // Otherwise, redirect to login
      window.location.href = '/login';
      return Promise.reject(error);
    } catch (refreshError) {
      clearTokens();
      window.location.href = '/login';
      return Promise.reject(refreshError);
    }
  }

  return Promise.reject(error);
};
