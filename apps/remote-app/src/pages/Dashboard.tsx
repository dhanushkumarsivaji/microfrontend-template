import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HomeIcon from '@mui/icons-material/Home';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import type { AppInfo, UserProfile } from '@mfe/shared';
import { useShellNavigate } from '../context/NavigationContext';
import { useAuth } from '../context/AuthContext';

interface DashboardProps {
  app?: AppInfo;
  user?: UserProfile;
}

const DashboardPage = ({ app, user }: DashboardProps) => {
  const navigateToShell = useShellNavigate();
  const { hasRole } = useAuth();

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Typography variant="h5">Remote App</Typography>
        <Chip
          icon={<CheckCircleIcon />}
          label="Federated"
          color="success"
          size="small"
        />
      </Box>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          This is a federated micro-frontend
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This component is loaded at runtime via Webpack Module Federation.
          It runs on its own port (3001) during development, and is deployed
          independently in production. The shell loads it dynamically.
        </Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Props from Shell:
        </Typography>
        <Typography variant="body2">
          <strong>App:</strong> {app?.name || 'standalone mode (no shell props)'}
        </Typography>
        <Typography variant="body2">
          <strong>User:</strong> {user?.name || 'not provided'}
        </Typography>
      </Paper>

      {hasRole('admin') && (
        <Paper sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'warning.main' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <AdminPanelSettingsIcon color="warning" />
            <Typography variant="h6" color="warning.main">
              Admin Panel
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            This section is only visible to users with the <strong>admin</strong> role.
            Use <code>hasRole('admin')</code> from <code>useAuth()</code> to guard
            admin-only UI inside remote components.
          </Typography>
        </Paper>
      )}

      <Button
        variant="contained"
        startIcon={<HomeIcon />}
        onClick={() => navigateToShell('/')}
      >
        Go to Shell Home
      </Button>
    </Box>
  );
};

export default DashboardPage;
