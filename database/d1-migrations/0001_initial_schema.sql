-- Initial D1 schema for guest profiles and program progress.
-- This is intentionally separate from database/schema/001_initial.sql,
-- which remains the legacy MySQL schema.

CREATE TABLE IF NOT EXISTS guest_profiles (
  id TEXT NOT NULL PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  locale TEXT NOT NULL DEFAULT 'ru'
    CHECK (locale IN ('ru', 'en', 'hy-AM', 'uk')),
  audience TEXT
    CHECK (audience IS NULL OR audience IN ('person_seeking_support', 'loved_one')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  last_seen_at TEXT,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_guest_profiles_expiry
  ON guest_profiles (expires_at);

CREATE TABLE IF NOT EXISTS program_progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guest_profile_id TEXT NOT NULL,
  program_key TEXT NOT NULL CHECK (length(program_key) BETWEEN 1 AND 80),
  step_key TEXT NOT NULL CHECK (length(step_key) BETWEEN 1 AND 80),
  status TEXT NOT NULL DEFAULT 'started'
    CHECK (status IN ('started', 'completed', 'skipped')),
  started_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  completed_at TEXT,
  CONSTRAINT uq_profile_program_step UNIQUE (guest_profile_id, program_key, step_key),
  CONSTRAINT fk_progress_guest_profile
    FOREIGN KEY (guest_profile_id) REFERENCES guest_profiles(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_progress_profile
  ON program_progress (guest_profile_id);
