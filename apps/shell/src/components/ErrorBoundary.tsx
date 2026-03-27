import { FallbackProps } from 'react-error-boundary';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

/**
 * Error fallback component — exposed via Module Federation
 * so remote apps can import and use the same error boundary.
 *
 * Usage in remote:
 *   import ErrorFallback from 'shell/ErrorBoundary';
 */
const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => (
  <Box
    role="alert"
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '40vh',
      gap: 2,
      p: 4,
    }}
  >
    <ErrorOutlineIcon color="error" sx={{ fontSize: 64 }} />
    <Typography variant="h5" color="error">
      Something went wrong
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 500, textAlign: 'center' }}>
      {(error as Error)?.message || 'An unexpected error occurred.'}
    </Typography>
    <Button variant="contained" onClick={resetErrorBoundary}>
      Try Again
    </Button>
  </Box>
);

export default ErrorFallback;
