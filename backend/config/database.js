// backend/config/database.js
require('dotenv').config();

const { Sequelize } = require('sequelize');

// Configuración según entorno
const config = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mariadb',
    dialectOptions: {
      // Usar offset UTC directo para Venezuela (UTC-4)
      timezone: '-04:00',
    },
    logging: console.log, // Mostrar queries SQL en consola (desarrollo)
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mariadb',
    dialectOptions: {
      timezone: '-04:00',
    },
    logging: false, // No mostrar queries en producción
    pool: {
      max: 20,
      min: 5,
      acquire: 60000,
      idle: 30000
    },
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  }
};

// Crear instancia de Sequelize
const sequelize = new Sequelize(
  config[process.env.NODE_ENV || 'development'].database,
  config[process.env.NODE_ENV || 'development'].username,
  config[process.env.NODE_ENV || 'development'].password,
  {
    host: config[process.env.NODE_ENV || 'development'].host,
    port: config[process.env.NODE_ENV || 'development'].port,
    dialect: config[process.env.NODE_ENV || 'development'].dialect,
    dialectOptions: config[process.env.NODE_ENV || 'development'].dialectOptions,
    logging: config[process.env.NODE_ENV || 'development'].logging,
    pool: config[process.env.NODE_ENV || 'development'].pool,
    define: {
      timestamps: true,
      underscored: true,
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci'
    },
    // Importante: timezone global para Sequelize
    timezone: '-04:00'
  }
);

// Probar conexión
sequelize.authenticate()
  .then(() => {
    console.log('✅ Conexión a MariaDB establecida exitosamente.');
  })
  .catch(err => {
    console.error('❌ Error al conectar con MariaDB:', err.message);
    console.error('💡 Sugerencia: Verifica usuario/contraseña en .env y plugin de autenticación');
    process.exit(1); // Salir si no hay conexión a BD
  });

module.exports = sequelize;