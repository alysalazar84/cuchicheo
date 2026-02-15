import React from 'react';
import { Alert, Box } from '@mui/material';

const ErrorAlert = ({ message, onClose }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Alert 
        severity="error" 
        onClose={onClose}
        sx={{ 
          backgroundColor: '#ffebee',
          color: '#c62828',
          border: '1px solid #ef9a9a'
        }}
      >
        {message}
      </Alert>
    </Box>
  );
};

export default ErrorAlert;