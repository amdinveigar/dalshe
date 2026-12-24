'use strict';
const express = require('express');
const router = express.Router();
const { createGuestProfile, findGuestProfile } = require('../services/guest-profile-service');

const COOKIE_NAME = 'dalshe_guest';
const ALLOWED_LOCALES = new Set(['ru', 'en', 'hy-AM', 'uk']);

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/v1',
    maxAge: 180 * 24 * 60 * 60 * 1000
  };
}

router.post('/', async (req, res, next) => {
  try {
    const locale = ALLOWED_LOCALES.has(req.body && req.body.locale) ? req.body.locale : 'ru';
    const profile = await createGuestProfile(locale);
    res.cookie(COOKIE_NAME, profile.token, cookieOptions());
    res.status(201).json({
      profile: { id: profile.id, locale, expiresAt: profile.expiresAt.toISOString() }
    });
  } catch (err) { next(err); }
});

router.get('/me', async (req, res, next) => {
  try {
    const profile = await findGuestProfile(req.cookies && req.cookies[COOKIE_NAME]);
    if (!profile) {
      res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: 'lax', path: '/api/v1' });
      return res.status(401).json({
        error: { code: 'GUEST_PROFILE_NOT_FOUND', message: 'Гостевой профиль не найден или срок его действия истёк.' }
      });
    }
    res.json({ profile: {
      id: profile.id,
      locale: profile.locale,
      createdAt: profile.created_at,
      expiresAt: profile.expires_at
    }});
  } catch (err) { next(err); }
});
module.exports = router;