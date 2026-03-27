import { createRoot, Root } from 'react-dom/client';
import { useState, useEffect, useCallback } from 'react';
import {
  RouterProvider,
  createBrowserRouter,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import type { RemoteMountProps, RemoteMountReturn, NavigationBus, UserProfile } from '@mfe/shared';
import App from './App';
import { NavigationContext } from './context/NavigationContext';
import { AuthContext } from './context/AuthContext';

// ─── Federated Mode ──────────────────────────────────────────
// No Router — uses NavigationBus + state for routing.
// This avoids "Router inside Router" when the shell already has BrowserRouter.

interface FederatedAppProps {
  initialPath: string;
  navigationBus: NavigationBus;
  basePath: string;
  isAuthenticated: boolean;
  app?: any;
  user?: UserProfile;
}

const buildAuthValue = (isAuthenticated: boolean, user?: UserProfile) => ({
  isAuthenticated,
  user,
  hasRole: (...roles: string[]) =>
    roles.some((r) => user?.roles?.includes(r) ?? false),
});

const FederatedApp = ({
  initialPath,
  navigationBus,
  basePath,
  ...appProps
}: FederatedAppProps) => {
  const [currentPath, setCurrentPath] = useState(initialPath);

  // Shell → Remote: listen for navigation events from shell
  useEffect(() => {
    const unsubscribe = navigationBus.subscribe((pathname: string) => {
      const relative = pathname.startsWith(basePath)
        ? pathname.slice(basePath.length) || '/'
        : pathname;
      setCurrentPath(relative);
    });
    return unsubscribe;
  }, [navigationBus, basePath]);

  // Navigate within the remote (prefixes basePath)
  const navigate = useCallback(
    (path: string) => {
      setCurrentPath(path);
      const fullPath = basePath + (path === '/' ? '' : path);
      navigationBus.navigate(fullPath);
    },
    [navigationBus, basePath],
  );

  // Navigate to a shell-level route (sends absolute path, bypasses basePath)
  const navigateToShell = useCallback(
    (path: string) => {
      navigationBus.navigate(path);
    },
    [navigationBus],
  );

  return (
    <AuthContext.Provider value={buildAuthValue(appProps.isAuthenticated, appProps.user)}>
      <NavigationContext.Provider value={{ currentPath, navigate, navigateToShell }}>
        <App {...appProps} />
      </NavigationContext.Provider>
    </AuthContext.Provider>
  );
};

/**
 * Mount function — called by the shell via Module Federation.
 * No Router used — NavigationBus handles all routing via state.
 */
export const mount = ({
  el,
  initialPath,
  navigationBus,
  isAuthenticated,
  app,
  user,
}: RemoteMountProps): RemoteMountReturn => {
  const basePath = '/remote-app';
  const relativePath = initialPath.startsWith(basePath)
    ? initialPath.slice(basePath.length) || '/'
    : initialPath;

  const root = createRoot(el);
  root.render(
    <FederatedApp
      initialPath={relativePath}
      navigationBus={navigationBus}
      basePath={basePath}
      isAuthenticated={isAuthenticated}
      app={app}
      user={user}
    />,
  );

  return {
    unmount: () => root.unmount(),
  };
};

// ─── Standalone Development Mode ─────────────────────────────
// Uses BrowserRouter (safe — no parent Router exists in standalone).
// Bridges react-router hooks → NavigationContext so App works the same way.
const devRoot = document.getElementById('_remote-dev-root');

if (devRoot) {
  const StandaloneNav = ({ children }: { children: React.ReactNode }) => {
    const rrNavigate = useNavigate();
    const location = useLocation();

    const navigate = useCallback(
      (path: string) => rrNavigate(path),
      [rrNavigate],
    );

    const navigateToShell = useCallback(
      (path: string) => rrNavigate(path),
      [rrNavigate],
    );

    return (
      <NavigationContext.Provider value={{ currentPath: location.pathname, navigate, navigateToShell }}>
        {children}
      </NavigationContext.Provider>
    );
  };

  const mockUser: UserProfile = { id: '1', name: 'Dev User', email: 'dev@local', roles: ['admin', 'user'] };

  const router = createBrowserRouter([
    {
      path: '/*',
      element: (
        <AuthContext.Provider value={buildAuthValue(true, mockUser)}>
          <StandaloneNav>
            <App isAuthenticated={true} user={mockUser} />
          </StandaloneNav>
        </AuthContext.Provider>
      ),
    },
  ]);

  const root: Root = createRoot(devRoot);
  root.render(<RouterProvider router={router} />);
}
