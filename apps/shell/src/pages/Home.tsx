import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import CodeIcon from '@mui/icons-material/Code';
import ExtensionIcon from '@mui/icons-material/Extension';
import SecurityIcon from '@mui/icons-material/Security';

const features = [
  {
    icon: <CodeIcon sx={{ fontSize: 40 }} color="primary" />,
    title: 'Module Federation',
    description: 'Webpack 5 Module Federation for runtime micro-frontend composition. Each app is independently deployable.',
  },
  {
    icon: <ExtensionIcon sx={{ fontSize: 40 }} color="secondary" />,
    title: 'Shared Dependencies',
    description: 'React, React DOM, and React Router are shared singletons — loaded once, used everywhere.',
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40 }} color="success" />,
    title: 'Auth Federation',
    description: 'Authentication lives in the shell. Remotes import acquireToken via federation — no duplicate auth logic.',
  },
];

const HomePage = () => (
  <Box>
    <Typography variant="h4" gutterBottom>
      Micro-Frontend Shell
    </Typography>
    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
      This is the host application. Navigate to &quot;Remote App&quot; to see a federated micro-frontend loaded at runtime.
    </Typography>
    <Grid container spacing={3}>
      {features.map(({ icon, title, description }) => (
        <Grid key={title} size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Box sx={{ mb: 2 }}>{icon}</Box>
            <Typography variant="h6" gutterBottom>{title}</Typography>
            <Typography variant="body2" color="text.secondary">{description}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default HomePage;
