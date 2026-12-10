// Carga y validación de variables de entorno del servicio.
// Los secretos NO tienen valor por defecto: si faltan, el arranque falla con
// un mensaje explícito en lugar de firmar tokens con una clave conocida.
// src/app.js ejecuta require('dotenv').config() antes de importar este módulo.

function requerido(nombre) {
  const valor = process.env[nombre];
  if (!valor || !String(valor).trim()) {
    throw new Error(
      '[Config] Falta la variable de entorno obligatoria "' + nombre + '". ' +
      'Defínela en .env (ver .env.example) antes de iniciar el servicio.'
    );
  }
  return String(valor);
}

module.exports = {
  port: parseInt(process.env.PORT || '3000', 10),
  jwtSecret: requerido('JWT_SECRET'),
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER || 'postgres',
    database: process.env.DB_NAME || 'sicopv_db',
    password: requerido('DB_PASSWORD'),
  },
};
