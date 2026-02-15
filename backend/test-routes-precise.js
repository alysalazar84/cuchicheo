// backend/test-routes-precise.js
console.log('🔍 DIAGNÓSTICO DE RUTAS\n');

const routes = [
  { name: 'institutions', path: './routes/institutions' },
  { name: 'posts', path: './routes/posts' },
  { name: 'reactions', path: './routes/reactions' },
  { name: 'shares', path: './routes/shares' }
];

routes.forEach(route => {
  try {
    const module = require(route.path);
    const type = typeof module;
    const isRouter = module && module.constructor && module.constructor.name === 'Router';
    
    if (isRouter) {
      console.log(`✅ ${route.name}.js - EXPORTA ROUTER CORRECTAMENTE`);
    } else {
      console.log(`❌ ${route.name}.js - EXPORTA: ${type} [${JSON.stringify(module, null, 2).slice(0, 50)}...]`);
    }
  } catch (error) {
    console.error(`🔥 ${route.name}.js - ERROR AL CARGAR: ${error.message}`);
  }
});
