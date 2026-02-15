// backend/config/passport.js
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const db = require('../models');
const crypto = require('crypto');
const oauthConfig = require('./oauth');

// Serializar usuario
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserializar usuario
passport.deserializeUser(async (id, done) => {
  try {
    const user = await db.User.findByPk(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Estrategia Google OAuth
passport.use(new GoogleStrategy({
  clientID: oauthConfig.google.clientID,
  clientSecret: oauthConfig.google.clientSecret,
  callbackURL: oauthConfig.google.callbackURL,
  scope: oauthConfig.google.scope
},
async (accessToken, refreshToken, profile, done) => {
  try {
    console.log('🔍 [Google OAuth] Perfil recibido:', {
      id: profile.id,
      email: profile.emails?.[0]?.value,
      name: profile.displayName,
      picture: profile.photos?.[0]?.value
    });

    // Buscar usuario por google_id
    let user = await db.User.findOne({
      where: { google_id: profile.id }
    });

    if (user) {
      // Usuario existente con Google
      console.log('✅ [Google OAuth] Usuario existente encontrado');
      user.last_login = new Date();
      await user.save();
      return done(null, user);
    }

    // Buscar usuario por email
    const email = profile.emails?.[0]?.value;
    if (email) {
      user = await db.User.findOne({
        where: { email: email.toLowerCase() }
      });

      if (user) {
        // Usuario existente con email, vincular Google
        console.log('🔗 [Google OAuth] Vinculando Google a usuario existente');
        user.google_id = profile.id;
        user.auth_provider = 'google';
        user.avatar_url = profile.photos?.[0]?.value || user.avatar_url;
        user.last_login = new Date();
        await user.save();
        return done(null, user);
      }
    }

    // Crear nuevo usuario con Google
    console.log('🆕 [Google OAuth] Creando nuevo usuario');
    const username = `google_${profile.id.substring(0, 8)}`;
    
    user = await db.User.create({
      username: username,
      email: email || `${username}@cuchicheo.local`,
      password_hash: null,  // No hay contraseña para OAuth
      display_name: profile.displayName || username,
      avatar_url: profile.photos?.[0]?.value || null,
      google_id: profile.id,
      auth_provider: 'google',
      is_verified: true,  // Google ya verificó el email
      is_active: true
    });

    console.log('✅ [Google OAuth] Nuevo usuario creado:', user.username);
    done(null, user);

  } catch (error) {
    console.error('❌ [Google OAuth] Error:', error);
    done(error, null);
  }
}));

module.exports = passport;