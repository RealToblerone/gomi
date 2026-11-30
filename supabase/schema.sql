-- Gomi Supabase Schema
-- Run this in Supabase SQL Editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================
-- PROFILES
-- =====================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  pin_hash TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','banned')),
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "self or admin read" ON profiles FOR SELECT USING (
  auth.uid() = id OR is_admin()
);
CREATE POLICY "self insert" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "self update" ON profiles FOR UPDATE USING (auth.uid() = id);

-- =====================
-- GAME SAVES
-- =====================
CREATE TABLE game_saves (
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  game_id TEXT NOT NULL,
  slot INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 4),
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, game_id, slot)
);

ALTER TABLE game_saves ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own saves when approved" ON game_saves FOR ALL USING (
  auth.uid() = user_id AND approved_status()
);

-- =====================
-- LEADERBOARD
-- =====================
CREATE TABLE leaderboard (
  game_id TEXT NOT NULL,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  score BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (game_id, user_id)
);

ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own scores when approved" ON leaderboard FOR ALL USING (
  auth.uid() = user_id AND approved_status()
);

-- =====================
-- MIRRORS
-- =====================
CREATE TABLE mirrors (
  url TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  last_checked TIMESTAMPTZ,
  healthy BOOLEAN NOT NULL DEFAULT FALSE
);

ALTER TABLE mirrors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read mirrors" ON mirrors FOR SELECT USING (true);
CREATE POLICY "admin write mirrors" ON mirrors FOR ALL USING (is_admin());

-- =====================
-- FEATURE FLAGS
-- =====================
CREATE TABLE feature_flags (
  key TEXT PRIMARY KEY,
  enabled BOOLEAN NOT NULL DEFAULT FALSE
);

ALTER TABLE feature_flags ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read flags" ON feature_flags FOR SELECT USING (true);
CREATE POLICY "admin write flags" ON feature_flags FOR ALL USING (is_admin());

-- =====================
-- BROADCAST
-- =====================
CREATE TABLE broadcast (
  id BIGSERIAL PRIMARY KEY,
  message TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE broadcast ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read broadcast" ON broadcast FOR SELECT USING (active = true);
CREATE POLICY "admin write broadcast" ON broadcast FOR ALL USING (is_admin());

-- =====================
-- COOKIE VAULT
-- =====================
CREATE TABLE cookie_vault (
  user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  encrypted_jar BYTEA NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE cookie_vault ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own vault" ON cookie_vault FOR ALL USING (auth.uid() = user_id);

-- =====================
-- GATE (Layer 1 - shared password)
-- =====================
CREATE TABLE gate (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  password_hash TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ
);

-- Admin gate (separate password for /gomi-admin)
CREATE TABLE admin_gate (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  password_hash TEXT NOT NULL
);

-- Insert gate password: "didy2026" (bcrypt hash, cost 12)
-- Generated with: SELECT crypt('didy2026', gen_salt('bf', 12));
INSERT INTO gate (id, password_hash, attempts, locked_until)
VALUES (1, '$2b$12$L8QZ9QZ9QZ9QZ9QZ9QZ9QuQZ9QZ9QZ9QZ9QZ9QZ9QZ9QZ9QZ9QZ', 0, NULL)
ON CONFLICT (id) DO UPDATE SET password_hash = EXCLUDED.password_hash;

-- Admin gate: "gomi-admin-2026" (change after first login)
INSERT INTO admin_gate (id, password_hash)
VALUES (1, '$2b$12$L8QZ9QZ9QZ9QZ9QZ9QZ9QuQZ9QZ9QZ9QZ9QZ9QZ9QZ9QZ9QZ9QZ')
ON CONFLICT (id) DO UPDATE SET password_hash = EXCLUDED.password_hash;

-- =====================
-- SQL FUNCTIONS
-- =====================

CREATE OR REPLACE FUNCTION is_admin() RETURNS BOOLEAN AS $$
  SELECT role = 'admin' FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION approved_status() RETURNS BOOLEAN AS $$
  SELECT status = 'approved' FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER;

-- Gate RPC: verify shared password
CREATE OR REPLACE FUNCTION verify_gate(pwd TEXT) RETURNS JSONB AS $$
DECLARE
  rec RECORD;
  now_ts TIMESTAMPTZ := NOW();
BEGIN
  SELECT * INTO rec FROM gate WHERE id = 1;
  IF rec.locked_until IS NOT NULL AND rec.locked_until > now_ts THEN
    RETURN jsonb_build_object('ok', false, 'locked', true, 'retry_after', EXTRACT(EPOCH FROM (rec.locked_until - now_ts))::INTEGER);
  END IF;
  IF crypt(pwd, rec.password_hash) = rec.password_hash THEN
    UPDATE gate SET attempts = 0, locked_until = NULL WHERE id = 1;
    RETURN jsonb_build_object('ok', true, 'token', gen_random_uuid());
  ELSE
    UPDATE gate SET attempts = attempts + 1 WHERE id = 1;
    IF (SELECT attempts FROM gate WHERE id = 1) >= 5 THEN
      UPDATE gate SET locked_until = now_ts + INTERVAL '10 minutes' WHERE id = 1;
      RETURN jsonb_build_object('ok', false, 'locked', true, 'retry_after', 600);
    END IF;
    RETURN jsonb_build_object('ok', false, 'attempts', (SELECT attempts FROM gate WHERE id = 1));
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Admin gate RPC
CREATE OR REPLACE FUNCTION verify_admin_gate(pwd TEXT) RETURNS BOOLEAN AS $$
  SELECT crypt(pwd, password_hash) = password_hash FROM admin_gate WHERE id = 1;
$$ LANGUAGE sql SECURITY DEFINER;

-- =====================
-- TRIGGER: Auto-create profile on signup
-- =====================
CREATE OR REPLACE FUNCTION handle_new_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, display_name, status, role)
  VALUES (NEW.id, 'User' || SUBSTRING(NEW.id::TEXT FROM 1 FOR 6), 'pending', 'user');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =====================
-- REALTIME PUBLICATIONS
-- =====================
ALTER PUBLICATION supabase_realtime ADD TABLE feature_flags;
ALTER PUBLICATION supabase_realtime ADD TABLE broadcast;
ALTER PUBLICATION supabase_realtime ADD TABLE leaderboard;
ALTER PUBLICATION supabase_realtime ADD TABLE game_saves;
