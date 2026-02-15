import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { Container, Box, CircularProgress, Typography } from '@mui/material';  // ✅ Eliminado Alert

const AuthCallbackPage = () => {
  const [searchParams] = useSearchParams();
  const { handleAuthCallback } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const userParam = searchParams.get('user');
    const error = searchParams.get('error');

    if (error) {
      console.error('Error en autenticación:', error);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      return;
    }

    if (token && userParam) {
      try {
        const user = JSON.parse(decodeURIComponent(userParam));
        handleAuthCallback(token, user);
      } catch (err) {
        console.error('Error al procesar callback:', err);
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    } else {
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    }
  }, [searchParams, handleAuthCallback, navigate]);

  return (
    <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <CircularProgress size={60} />
        <Typography variant="h6">Autenticando...</Typography>
        <Typography variant="body2" color="text.secondary">
          Por favor espera mientras procesamos tu autenticación
        </Typography>
      </Box>
    </Container>
  );
};

export default AuthCallbackPage;