// backend/test-models.js
const db = require('./models');

console.log('\n=== MODELOS CARGADOS ===');
Object.keys(db).forEach(modelName => {
  if (modelName !== 'sequelize' && modelName !== 'Sequelize') {
    console.log(`✅ ${modelName}`);
  }
});

console.log('\n=== PROBANDO CONEXIÓN ===');
db.sequelize.authenticate()
  .then(() => {
    console.log('✅ Conexión a base de datos exitosa\n');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error de conexión:', err);
    process.exit(1);
  });