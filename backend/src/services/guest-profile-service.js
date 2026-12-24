'use strict';
const crypto = require('node:crypto');
const pool = require('../db/pool');
const env = require('../config/env');

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function createGuestProfile(locale) {
  const id = crypto.randomUUID();
  const token = crypto.randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + env.guestProfileTtlDays * 86400000);
  await pool.execute(
    'INSERT INTO guest_profiles (id, token_hash, locale, expires_at) VALUES (?, ?, ?, ?)',
    [id, hashToken(token), locale, expiresAt]
  );
  return { id, token, expiresAt };
}

async function findGuestProfile(token) {
  if (!token || typeof token !== 'string' || token.length > 128) return null;
  const [rows] = await pool.execute(
    'SELECT id, locale, created_at, expires_at FROM guest_profiles WHERE token_hash = ? AND expires_at > UTC_TIMESTAMP() LIMIT 1',
    [hashToken(token)]
  );
  if (!rows.length) return null;
  await pool.execute('UPDATE guest_profiles SET last_seen_at = UTC_TIMESTAMP() WHERE id = ?', [rows[0].id]);
  return rows[0];
}
module.exports = { createGuestProfile, findGuestProfile };