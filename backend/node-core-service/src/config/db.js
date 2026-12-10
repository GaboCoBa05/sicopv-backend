const { Pool } = require('pg');
const env = require('./env');

// Única fuente de verdad: PostgreSQL. No existe capa de datos simulada ni
// usuarios semilla inyectados en runtime; los datos viven en la base.
const pool = new Pool({
  ...env.db,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('[DB] Error inesperado en el pool de conexiones:', err.message);
});

// Comprobación de conexión (solo diagnóstico al arranque)
pool.connect()
  .then(client => {
    console.log('[DB] Conectado exitosamente a PostgreSQL (' + env.db.host + ':' + env.db.port + ')');
    client.release();
  })
  .catch(err => {
    console.error('[DB] No se pudo conectar a PostgreSQL (' + err.message + '). La API responderá con error hasta que la base esté disponible.');
  });

// Ejecuta una consulta y propaga cualquier error. Los controladores deciden
// el código HTTP; nunca se sustituyen datos reales por datos inventados.
async function query(text, params = []) {
  return pool.query(text, params);
}

module.exports = {
  pool,
  query
};
