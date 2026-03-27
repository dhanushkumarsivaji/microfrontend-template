import { useNavigate, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { ROUTES } from '@mfe/shared';
import useAuthStore from '../store/useAuthStore';

const navItems = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Remote App', path: ROUTES.REMOTE_APP },
];

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, setUser, logout } = useAuthStore();

  const isAdmin = user?.roles?.includes('admin') ?? false;

  const handleAuthToggle = () => {
    if (isAuthenticated) {
      logout();
    } else {
      setUser({ id: '1', name: 'Demo User', email: 'demo@example.com', roles: ['user'] });
    }
  };

  const handleAdminToggle = () => {
    if (!isAuthenticated) return;
    const currentRoles = user?.roles ?? ['user'];
    const newRoles = isAdmin
      ? currentRoles.filter((r) => r !== 'admin')
      : [...currentRoles, 'admin'];
    setUser({ ...user!, roles: newRoles });
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <DashboardIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ mr: 3 }}>
          MFE Shell
        </Typography>

        {/* Navigation */}
        <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
          {navItems.map(({ label, path }) => (
            <Button
              key={path}
              color="inherit"
              variant={location.pathname.startsWith(path) && path !== '/' ? 'outlined' : 'text'}
              onClick={() => navigate(path)}
              sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
            >
              {label}
            </Button>
          ))}
        </Box>

        {/* Auth controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FormControlLabel
            control={
              <Switch
                checked={isAuthenticated}
                onChange={handleAuthToggle}
                size="small"
                sx={{ '& .MuiSwitch-thumb': { color: isAuthenticated ? '#4caf50' : '#f44336' } }}
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {isAuthenticated ? <LockOpenIcon fontSize="small" /> : <LockIcon fontSize="small" />}
                <Typography variant="body2">Auth</Typography>
              </Box>
            }
            sx={{ color: 'inherit', mr: 0 }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={isAdmin}
                onChange={handleAdminToggle}
                disabled={!isAuthenticated}
                size="small"
                sx={{ '& .MuiSwitch-thumb': { color: isAdmin ? '#ff9800' : undefined } }}
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AdminPanelSettingsIcon fontSize="small" />
                <Typography variant="body2">Admin</Typography>
              </Box>
            }
            sx={{ color: 'inherit', mr: 0 }}
          />

          {isAuthenticated && (
            <Chip
              label={`${user?.name}${isAdmin ? ' (admin)' : ''}`}
              size="small"
              sx={{ color: 'inherit', borderColor: 'rgba(255,255,255,0.5)' }}
              variant="outlined"
            />
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
