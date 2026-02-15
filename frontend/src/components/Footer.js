import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
      }}
    >
      <Container maxWidth="sm">
        <Typography variant="body1" align="center">
          🤫 Cuchicheo - Tu voz anónima contra la opresión
        </Typography>
        <Typography variant="body2" align="center" color="text.secondary">
          Plataforma segura para denunciar violaciones a los derechos humanos
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;