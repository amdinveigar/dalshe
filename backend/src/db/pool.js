'use strict';
const mysql = require('mysql2/promise');
const env = require('../config/env');

module.exports = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  user: env.db.user,
  password: env.db.password,
  // Require encrypted transport for MySQL caching_sha2_password authentication.
  // Railway's managed MySQL certificate is not exposed as a CA bundle here,
  // so certificate-chain verification is disabled; traffic remains TLS-encrypted.
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: false
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  timezone: 'Z'
});
