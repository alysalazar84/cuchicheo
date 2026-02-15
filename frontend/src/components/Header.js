// frontend/src/components/Header.js
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { Home, Add, Info, Person, Login, Logout } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';  // ✅ Ya lo tienes

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  return (
    <AppBar position="static" color="primary" elevation={2}>
      <Toolbar>
        <IconButton edge="start" color="inherit" component={Link} to="/">
          <Home />
        </IconButton>
        
        <Typography 
          variant="h6" 
          component={Link} 
          to="/"
          sx={{ 
            flexGrow: 1, 
            fontWeight: 'bold',
            color: 'white',
            textDecoration: 'none'
          }}
        >
          🤫 Cuchicheo
        </Typography>

        <Button 
          color="inherit" 
          component={Link} 
          to="/create-post"
          startIcon={<Add />}
          sx={{ mr: 2 }}
        >
          Nueva Denuncia
        </Button>

        <Button 
          color="inherit" 
          component={Link} 
          to="/about"
          startIcon={<Info />}
          sx={{ mr: 2 }}
        >
          Acerca de
        </Button>

        {user ? (
          <>
            <Button 
              color="inherit" 
              component={Link} 
              to="/profile"
              startIcon={<Person />}
              sx={{ mr: 2 }}
            >
              {user.display_name || user.username}
            </Button>
            <Button 
              color="inherit" 
              onClick={handleLogout}
              startIcon={<Logout />}
            >
              Salir
            </Button>
          </>
        ) : (
          <Button 
            color="inherit" 
            component={Link} 
            to="/login"
            startIcon={<Login />}
          >
            Iniciar Sesión
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;