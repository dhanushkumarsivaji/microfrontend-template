import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useAppNavigate } from '../context/NavigationContext';

/**
 * Second page — demonstrates internal navigation within the remote app.
 * When you navigate here via the tab, the shell's URL bar updates too
 * (e.g., /remote-app/details) thanks to the NavigationBus.
 */
const SecondPage = () => {
  const navigate = useAppNavigate();

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Details Page
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          This page is inside the remote micro-frontend. Notice that the shell&apos;s
          URL bar shows <code>/remote-app/details</code> — the NavigationBus keeps
          the shell and remote in sync bidirectionally.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Try editing the URL in the browser to <code>/remote-app</code> — the shell
          will fire the NavigationBus, and this remote will navigate back to the
          Dashboard tab automatically.
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
        >
          Back to Dashboard
        </Button>
      </Paper>
    </Box>
  );
};

export default SecondPage;
