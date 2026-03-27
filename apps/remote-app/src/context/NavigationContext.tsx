import { createContext, useContext } from 'react';

interface NavigationContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  /** Navigate to a shell-level route (e.g. '/' for Home). Bypasses basePath prefix. */
  navigateToShell: (path: string) => void;
}

export const NavigationContext = createContext<NavigationContextValue>({
  currentPath: '/',
  navigate: () => {},
  navigateToShell: () => {},
});

export const useAppNavigate = () => useContext(NavigationContext).navigate;
export const useShellNavigate = () => useContext(NavigationContext).navigateToShell;

export const useAppLocation = () => {
  const { currentPath } = useContext(NavigationContext);
  return { pathname: currentPath };
};
