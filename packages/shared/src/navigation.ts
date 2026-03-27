/**
 * Navigation Event Bus — enables bidirectional routing between shell and remotes.
 *
 * Problem: When a remote uses MemoryRouter (because shell owns BrowserRouter),
 * the shell can't navigate the remote externally, and the remote can't update
 * the shell's URL bar.
 *
 * Solution: A shared event bus that both shell and remote subscribe to.
 * - Remote navigates internally → fires event → shell updates URL bar
 * - Shell navigates via URL/link → fires event → remote re-renders at new path
 *
 * This is framework-agnostic and doesn't require shared state libraries.
 */

type NavigationListener = (pathname: string) => void;

interface NavigationBus {
  /** Subscribe to navigation events. Returns unsubscribe function. */
  subscribe: (listener: NavigationListener) => () => void;
  /** Emit a navigation event to all listeners */
  navigate: (pathname: string) => void;
  /** Get the last navigated path */
  getCurrentPath: () => string;
}

export const createNavigationBus = (initialPath = '/'): NavigationBus => {
  const listeners = new Set<NavigationListener>();
  let currentPath = initialPath;

  return {
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    navigate: (pathname) => {
      if (pathname !== currentPath) {
        currentPath = pathname;
        listeners.forEach((fn) => fn(pathname));
      }
    },
    getCurrentPath: () => currentPath,
  };
};

export type { NavigationBus, NavigationListener };
