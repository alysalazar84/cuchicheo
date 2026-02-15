// backend/controllers/authController.js
const db = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const passport = require('passport');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_for_development';
const JWT_EXPIRES_IN = '7d';

const hashIP = (ip) => {
  return crypto.createHash('sha256').update(ip + JWT_SECRET).digest('hex');
};

// Generar JWT
const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user.id, 
      username: user.username,
      email: user.email,
      is_admin: user.is_admin,
      auth_provider: user.auth_provider
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

// Registro con email/password
exports.register = async (req, res) => {
  try {
    const { username, email, password, display_name } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email y password son requeridos' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' });
    }

    const existingUser = await db.User.findOne({
      where: {
        [db.Sequelize.Op.or]: [
          { username: username.toLowerCase() },
          { email: email.toLowerCase() }
        ]
      }
    });

    if (existingUser) {
      return res.status(409).json({ error: 'El usuario o email ya existe' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await db.User.create({
      username: username.toLowerCase(),
      email: email.toLowerCase(),
      password_hash: passwordHash,
      display_name: display_name || username,
      ip_hash: hashIP(req.ip),
      device_fingerprint: req.headers['user-agent'] || null,
      is_verified: false,
      is_active: true,
      auth_provider: 'email'
    });

    const token = generateToken(user);

    console.log(`✅ Usuario registrado: ${user.username}`);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        display_name: user.display_name,
        avatar_url: user.avatar_url,
        is_verified: user.is_verified,
        is_admin: user.is_admin,
        auth_provider: user.auth_provider
      },
      token: token
    });

  } catch (error) {
    console.error('❌ Error en registro:', error);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
};

// Login con email/password
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const user = await db.User.findOne({
      where: { email: email.toLowerCase() }
    });

    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    if (!user.is_active) {
      return res.status(403).json({ error: 'Usuario desactivado' });
    }

    if (user.auth_provider !== 'email') {
      return res.status(400).json({ 
        error: `Esta cuenta usa ${user.auth_provider}. Usa esa opción para iniciar sesión.` 
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    user.last_login = new Date();
    user.ip_hash = hashIP(req.ip);
    await user.save();

    const token = generateToken(user);

    console.log(`✅ Usuario logueado: ${user.username}`);

    res.json({
      success: true,
      message: 'Login exitoso',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        display_name: user.display_name,
        avatar_url: user.avatar_url,
        is_verified: user.is_verified,
        is_admin: user.is_admin,
        auth_provider: user.auth_provider
      },
      token: token
    });

  } catch (error) {
    console.error('❌ Error en login:', error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
};

// Login con Google (inicia el flujo OAuth)
exports.googleLogin = passport.authenticate('google', {
  scope: ['profile', 'email'],
  session: false
});

// Callback de Google OAuth
exports.googleCallback = (req, res, next) => {
  passport.authenticate('google', { session: false }, (err, user, info) => {
    if (err) {
      console.error('❌ [Google OAuth] Error en callback:', err);
      return res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}?error=google_auth_failed`);
    }

    if (!user) {
      return res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}?error=user_not_found`);
    }

    // Generar JWT para el usuario
    const token = generateToken(user);

    // Redirigir al frontend con el token
    const redirectUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify({
      id: user.id,
      username: user.username,
      email: user.email,
      display_name: user.display_name,
      avatar_url: user.avatar_url,
      is_verified: user.is_verified,
      is_admin: user.is_admin,
      auth_provider: user.auth_provider
    }))}`;

    console.log('✅ [Google OAuth] Redirigiendo con token');
    res.redirect(redirectUrl);
  })(req, res, next);
};

// Obtener perfil
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await db.User.findByPk(userId, {
      attributes: ['id', 'username', 'email', 'display_name', 'avatar_url', 'is_verified', 'is_admin', 'auth_provider', 'created_at', 'preferences']
    });

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({
      success: true,
      user: user
    });

  } catch (error) {
    console.error('❌ Error al obtener perfil:', error);
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
};

// Actualizar perfil
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { display_name, avatar_url, preferences } = req.body;

    const user = await db.User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (display_name) user.display_name = display_name;
    if (avatar_url) user.avatar_url = avatar_url;
    if (preferences) user.preferences = { ...user.preferences, ...preferences };

    await user.save();

    res.json({
      success: true,
      message: 'Perfil actualizado exitosamente',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        display_name: user.display_name,
        avatar_url: user.avatar_url,
        preferences: user.preferences
      }
    });

  } catch (error) {
    console.error('❌ Error al actualizar perfil:', error);
    res.status(500).json({ error: 'Error al actualizar perfil' });
  }
};

// Middleware para verificar JWT
exports.verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Token no proporcionado' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expirado' });
    }
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// Logout (frontend debe eliminar el token)
exports.logout = (req, res) => {
  res.json({ success: true, message: 'Logout exitoso' });
};