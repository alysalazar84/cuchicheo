// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const passport = require('passport');

// Registro con email/password
router.post('/register', authController.register);

// Login con email/password
router.post('/login', authController.login);

// Login con Google (inicia el flujo OAuth)
router.get('/google', authController.googleLogin);

// Callback de Google OAuth
router.get('/google/callback', authController.googleCallback);

// Obtener perfil (requiere autenticación)
router.get('/profile', authController.verifyToken, authController.getProfile);

// Actualizar perfil (requiere autenticación)
router.put('/profile', authController.verifyToken, authController.updateProfile);

// Logout
router.post('/logout', authController.verifyToken, authController.logout);

module.exports = router;