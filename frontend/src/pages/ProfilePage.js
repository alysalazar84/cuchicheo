import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Box,
  Card,
  CardContent,
  Divider,
  Alert
} from '@mui/material';
import { useAuth } from '../components/AuthContext';

const ProfilePage = () => {
  const { user, logout, updateUser } = useAuth();
  const [displayName, setDisplayName] = useState(user?.display_name || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setDisplayName(user.display_name || '');
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3001/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('cuchicheo_token')}`
        },
        body: JSON.stringify({ display_name: displayName })
      });

      if (!response.ok) {
        throw new Error('Error al actualizar perfil');
      }

      const data = await response.json();
      updateUser(data.user);
      setMessage('Perfil actualizado exitosamente');
    } catch (error) {
      setMessage(error.message || 'Error al actualizar perfil');
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h6">No estás autenticado</Typography>
        <Button 
          variant="contained" 
          color="primary" 
          sx={{ mt: 2 }}
          onClick={() => window.location.href = '/login'}
        >
          Iniciar Sesión
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Mi Perfil
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Información de tu cuenta
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {message && (
              <Alert severity={message.includes('exitosamente') ? 'success' : 'error'}>
                {message}
              </Alert>
            )}

            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Username
              </Typography>
              <Typography variant="body1">{user.username}</Typography>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Email
              </Typography>
              <Typography variant="body1">{user.email}</Typography>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Nombre completo
              </Typography>
              <TextField
                fullWidth
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Tu nombre completo"
              />
            </Box>

            <Button
              variant="contained"
              onClick={handleSave}
              disabled={saving || displayName === user.display_name}
              fullWidth
            >
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </Button>

            <Divider />

            <Button
              variant="outlined"
              color="error"
              onClick={logout}
              fullWidth
            >
              Cerrar Sesión
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default ProfilePage;