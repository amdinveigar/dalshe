CREATE DATABASE IF NOT EXISTS dalshe
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dalshe;

CREATE TABLE IF NOT EXISTS guest_profiles (
  id CHAR(36) NOT NULL PRIMARY KEY,
  token_hash CHAR(64) NOT NULL UNIQUE,
  locale VARCHAR(8) NOT NULL DEFAULT 'ru',
  audience ENUM('person_seeking_support', 'loved_one') NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at TIMESTAMP NULL DEFAULT NULL,
  expires_at TIMESTAMP NOT NULL,
  INDEX idx_guest_profiles_expiry (expires_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS program_progress (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  guest_profile_id CHAR(36) NOT NULL,
  program_key VARCHAR(80) NOT NULL,
  step_key VARCHAR(80) NOT NULL,
  status ENUM('started', 'completed', 'skipped') NOT NULL DEFAULT 'started',
  started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL DEFAULT NULL,
  UNIQUE KEY uq_profile_program_step (guest_profile_id, program_key, step_key),
  INDEX idx_progress_profile (guest_profile_id),
  CONSTRAINT fk_progress_guest_profile FOREIGN KEY (guest_profile_id)
    REFERENCES guest_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Specialist, team, conversation and message tables are deferred until access,
-- qualification review, moderation and privacy rules are approved.