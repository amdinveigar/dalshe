'use strict';

const express = require('express');
const router = express.Router();
const pool = require('../db/pool');
const {
  createGuestProfile,
  findGuestProfile
} = require('../services/guest-profile-service');
const env = require('../config/env');

const COOKIE_NAME = 'dalshe_guest';
const ALLOWED_LOCALES = new Set(['ru', 'en', 'hy-AM', 'uk']);
const ALLOWED_STATUSES = new Set(['started', 'completed', 'skipped']);
const KEY_PATTERN = /^[a-z0-9][a-z0-9_-]{0,79}$/;

function cookieBaseOptions() {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/api/v1'
  };
}

function cookieOptions() {
  return {
    ...cookieBaseOptions(),
    maxAge: env.guestProfileTtlDays * 24 * 60 * 60 * 1000
  };
}

async function resolveProfile(req, res) {
  const profile = await findGuestProfile(
    req.cookies && req.cookies[COOKIE_NAME]
  );

  if (!profile) {
    res.clearCookie(COOKIE_NAME, cookieBaseOptions());

    res.status(401).json({
      error: {
        code: 'GUEST_PROFILE_NOT_FOUND',
        message: 'Гостевой профиль не найден или срок его действия истёк.'
      }
    });

    return null;
  }

  return profile;
}

router.post('/', async (req, res, next) => {
  try {
    const locale = ALLOWED_LOCALES.has(req.body && req.body.locale)
      ? req.body.locale
      : 'ru';

    const profile = await createGuestProfile(locale);

    res.cookie(COOKIE_NAME, profile.token, cookieOptions());

    res.status(201).json({
      profile: {
        id: profile.id,
        locale,
        expiresAt: profile.expiresAt.toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get('/me', async (req, res, next) => {
  try {
    const profile = await resolveProfile(req, res);

    if (!profile) return;

    res.json({
      profile: {
        id: profile.id,
        locale: profile.locale,
        createdAt: profile.created_at,
        expiresAt: profile.expires_at
      }
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/me', async (req, res, next) => {
  try {
    const profile = await resolveProfile(req, res);

    if (!profile) return;

    await pool.execute(
      'DELETE FROM guest_profiles WHERE id = ?',
      [profile.id]
    );

    res.clearCookie(COOKIE_NAME, cookieBaseOptions());

    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get('/me/progress', async (req, res, next) => {
  try {
    const profile = await resolveProfile(req, res);

    if (!profile) return;

    const [rows] = await pool.execute(
      'SELECT program_key AS programKey, step_key AS stepKey, status, started_at AS startedAt, updated_at AS updatedAt, completed_at AS completedAt FROM program_progress WHERE guest_profile_id = ? ORDER BY updated_at DESC',
      [profile.id]
    );

    res.json({
      progress: rows
    });
  } catch (err) {
    next(err);
  }
});

router.put('/me/progress', async (req, res, next) => {
  try {
    const profile = await resolveProfile(req, res);

    if (!profile) return;

    const body = req.body || {};
    const { programKey, stepKey, status } = body;

    if (
      typeof programKey !== 'string' ||
      !KEY_PATTERN.test(programKey) ||
      typeof stepKey !== 'string' ||
      !KEY_PATTERN.test(stepKey) ||
      !ALLOWED_STATUSES.has(status)
    ) {
      return res.status(400).json({
        error: {
          code: 'INVALID_PROGRESS',
          message: 'Нужны корректные programKey, stepKey и status.'
        }
      });
    }

    await pool.execute(
      'INSERT INTO program_progress (guest_profile_id, program_key, step_key, status, completed_at) VALUES (?, ?, ?, ?, IF(? = "completed", UTC_TIMESTAMP(), NULL)) ON DUPLICATE KEY UPDATE status = VALUES(status), completed_at = IF(VALUES(status) = "completed", COALESCE(completed_at, UTC_TIMESTAMP()), NULL)',
      [profile.id, programKey, stepKey, status, status]
    );

    res.status(200).json({
      saved: true,
      programKey,
      stepKey,
      status
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
