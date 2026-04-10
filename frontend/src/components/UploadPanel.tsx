import { Box, Button, Paper, Typography } from '@mui/material';

export function UploadPanel(): JSX.Element {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Upload Your Books</Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Supported formats: EPUB, PDF, TXT, MOBI. File validation and hash fingerprinting run on upload.
      </Typography>
      <Box
        sx={{
          border: '2px dashed',
          borderColor: 'primary.main',
          borderRadius: 2,
          p: 4,
          textAlign: 'center',
          backgroundColor: 'grey.50'
        }}
      >
        <Typography variant="body1" sx={{ mb: 2 }}>
          Drag and drop files here (backend endpoint: /api/books/upload)
        </Typography>
        <Button variant="contained">Choose Book</Button>
      </Box>
    </Paper>
  );
}
