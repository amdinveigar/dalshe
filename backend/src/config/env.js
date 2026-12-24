'use strict';
require('dotenv').config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5500',
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    name: process.env.DB_NAME || 'dalshe',
    user: process.env.DB_USER || 'dalshe_app',
    password: process.env.DB_PASSWORD || ''
  },
  guestProfileTtlDays: Number(process.env.GUEST_PROFILE_TTL_DAYS || 180)
};

if (!env.db.password && env.nodeEnv === 'production') {
  throw new Error('DB_PASSWORD must be configured in production');
}
if (!Number.isInteger(env.port) || env.port < 1 || env.port > 65535) {
  throw new Error('PORT must be a valid TCP port');
}
module.exports = env;