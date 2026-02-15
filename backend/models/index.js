// backend/models/index.js
'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const sequelize = require('../config/database');

const db = {};

// Cargar todos los modelos
fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js'
    );
  })
  .forEach(file => {
    try {
      const modelDefiner = require(path.join(__dirname, file));
      const model = modelDefiner(sequelize, Sequelize.DataTypes);
      db[model.name] = model;
      console.log(`✅ Modelo cargado: ${model.name}`);
    } catch (error) {
      console.error(`❌ Error cargando modelo ${file}:`, error.message);
    }
  });

// Establecer relaciones entre modelos - SOLO después de que todos estén cargados
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    try {
      db[modelName].associate(db);
      console.log(`🔗 Relaciones establecidas para: ${modelName}`);
    } catch (error) {
      console.error(`❌ Error estableciendo relaciones para ${modelName}:`, error.message);
    }
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;