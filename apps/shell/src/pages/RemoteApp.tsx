import { useRef, useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { createNavigationBus } from '@mfe/shared';
import type { RemoteMountReturn } from '@mfe/shared';
import useAuthStore from '../store/useAuthStore';

/**
 * Dynamically import the remote app's mount function via Module Federation.
 */
const loadRemoteApp = () => import('remoteApp/App');

/**
 * Shell page that loads a remote micro-frontend via Module Federation.
 *
 * Routing architecture:
 * 1. Shell owns BrowserRouter — the URL bar always reflects the full path
 * 2. Remote uses MemoryRouter — it doesn't touch the URL bar
 * 3. NavigationBus bridges them bidirectionally:
 *    - Remote navigates (e.g., click tab) → bus fires → shell updates URL bar
 *    - Shell navigates (e.g., URL change / back button) → bus fires → remote router.navigate()
 */
const RemoteAppPage = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<RemoteMountReturn | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuthStore();

  // Ref tracks current pathname so the bus subscriber always sees the latest value
  const locationRef = useRef(location.pathname);
  locationRef.current = location.pathname;

  // Create navigation bus once — stable reference across renders
  const navigationBus = useMemo(
    () => createNavigationBus(location.pathname),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  // Mount the remote app once
  useEffect(() => {
    let mounted = true;

    // Subscribe to bus events from the remote → update shell URL
    const unsubscribe = navigationBus.subscribe((pathname) => {
      if (pathname !== locationRef.current) {
        navigate(pathname, { replace: false });
      }
    });

    loadRemoteApp()
      .then(({ mount }) => {
        if (!mounted || !wrapperRef.current) return;
        mountRef.current = mount({
          el: wrapperRef.current,
          initialPath: location.pathname,
          navigationBus,
          isAuthenticated,
          user: user ?? undefined,
        });
        setLoading(false);
      })
      .catch((err: Error) => {
        if (!mounted) return;
        console.error('Failed to load remote app:', err);
        if (wrapperRef.current) {
          wrapperRef.current.innerHTML = `
            <div style="text-align:center;padding:40px">
              <h3>Remote App Unavailable</h3>
              <p style="color:#666">Make sure the remote is running on its configured port.</p>
              <code style="color:#d32f2f">${err.message}</code>
            </div>
          `;
        }
      });

    return () => {
      mounted = false;
      unsubscribe();
      mountRef.current?.unmount();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Shell URL changes (back/forward, direct URL edit) → push to remote via bus
  useEffect(() => {
    navigationBus.navigate(location.pathname);
  }, [location.pathname, navigationBus]);

  return (
    <Box>
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
          <CircularProgress size={24} />
          <Typography sx={{ ml: 2 }}>Loading remote app...</Typography>
        </Box>
      )}
      {/* This div must stay empty from React's perspective — the remote owns it via createRoot */}
      <div ref={wrapperRef} />
    </Box>
  );
};

export default RemoteAppPage;
