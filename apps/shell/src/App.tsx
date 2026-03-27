import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import { ROUTES } from '@mfe/shared';

// Lazy-loaded pages
const HomePage = lazy(() => import('./pages/Home'));
const RemoteAppPage = lazy(() => import('./pages/RemoteApp'));

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
});

const Loading = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
    <CircularProgress />
  </Box>
);

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Header />
    <Box component="main" sx={{ p: 3 }}>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          {/* Protected: requires authentication */}
          <Route path={`${ROUTES.REMOTE_APP}/*`} element={
            <ProtectedRoute>
              <RemoteAppPage />
            </ProtectedRoute>
          } />
          {/* Admin-only route example:
          <Route path="/admin/*" element={
            <ProtectedRoute requiredRoles={['admin']}>
              <AdminPage />
            </ProtectedRoute>
          } /> */}
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
      </Suspense>
    </Box>
  </ThemeProvider>
);

export default App;
