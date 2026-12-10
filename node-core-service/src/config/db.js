const { Pool } = require('pg');
const env = require('./env');

const pool = new Pool(env.db);

pool.on('connect', () => {
  console.log('✅ [PostgreSQL] Conectado a la base de datos de SiCoPV');
});

module.exports = pool;