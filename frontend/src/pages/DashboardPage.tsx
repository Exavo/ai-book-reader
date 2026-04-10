import { Box, Chip, Grid, Paper, Typography } from '@mui/material';
import { UploadPanel } from '../components/UploadPanel';

const milestones = [
  'Phase 1: Auth + Upload',
  'Phase 2: Reader + Progress',
  'Phase 3: AI + Audio',
  'Phase 4: Social + Analytics'
];

export function DashboardPage(): JSX.Element {
  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ mb: 1 }}>
        AI Book Reader
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        MVP foundation focused on secure uploads, reading progress sync, and extensible AI services.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <UploadPanel />
        </Grid>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Roadmap Status
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {milestones.map((item) => (
                <Chip key={item} label={item} color="primary" variant="outlined" />
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
