import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import type { AppInfo, UserProfile } from '@mfe/shared';
import { useAppNavigate, useAppLocation } from './context/NavigationContext';
import DashboardPage from './pages/Dashboard';
import SecondPage from './pages/SecondPage';

interface AppProps {
  isAuthenticated: boolean;
  app?: AppInfo;
  user?: UserProfile;
}

const theme = createTheme({
  palette: { primary: { main: '#1976d2' } },
});

/**
 * Remote App root layout.
 * Uses custom NavigationContext instead of react-router hooks so it works
 * both when federated (no Router) and standalone (Router bridges to context).
 */
const App = ({ app, user }: AppProps) => {
  const navigate = useAppNavigate();
  const location = useAppLocation();

  const currentTab = location.pathname === '/details' ? 1 : 0;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box>
        <Tabs
          value={currentTab}
          onChange={(_, newValue) => navigate(newValue === 1 ? '/details' : '/')}
          sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}
        >
          <Tab label="Dashboard" />
          <Tab label="Details" />
        </Tabs>
        {location.pathname === '/details' ? (
          <SecondPage />
        ) : (
          <DashboardPage app={app} user={user} />
        )}
      </Box>
    </ThemeProvider>
  );
};

export default App;
