import { AppBar, Container, Toolbar, Typography } from '@mui/material';
import { DashboardPage } from './pages/DashboardPage';

export function App(): JSX.Element {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">AI Book Reader Platform</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg">
        <DashboardPage />
      </Container>
    </>
  );
}
