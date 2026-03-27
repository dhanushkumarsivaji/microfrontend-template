import axiosLib, { AxiosInstance, InternalAxiosRequestConfig, AxiosError } from 'axios';
import { SESSION_KEYS } from '@mfe/shared';

/**
 * Create an axios instance with auth token injection and 401 retry.
 *
 * In production, the 401 retry imports `handle401Retry` from the shell
 * via Module Federation to refresh tokens centrally.
 */
const createAxiosInstance = (baseURL: string): AxiosInstance => {
  const instance = axiosLib.create({ baseURL });

  // Request interceptor — inject auth token
  instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = sessionStorage.getItem(SESSION_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response interceptor — handle 401
  instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        try {
          // Dynamic import from shell via Module Federation
          const { handle401Retry } = await import('shell/acquireToken');
          return handle401Retry(instance, error);
        } catch {
          // Shell not available (standalone mode) — redirect to login
          console.warn('Shell acquireToken not available, redirecting to login');
          window.location.href = '/login';
        }
      }
      return Promise.reject(error);
    },
  );

  return instance;
};

export const apiClient = createAxiosInstance(
  process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api',
);
