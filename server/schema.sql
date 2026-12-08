-- Database schema for the portfolio (SQLite).
-- One row per project, plus child tables for its tech stack, overview paragraphs,
-- highlights, and screenshots. Messages from the contact form go in "messages".

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS projects (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT    NOT NULL UNIQUE,      -- used in the URL: /projects/sports-rag
  title       TEXT    NOT NULL,
  tagline     TEXT    NOT NULL,
  category    TEXT    NOT NULL,
  status      TEXT    NOT NULL CHECK (status IN ('Complete', 'In progress', 'Planned')),
  context     TEXT    NOT NULL,             -- e.g. "Team project", "Personal project"
  role        TEXT    NOT NULL,
  github_url  TEXT,
  live_url    TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS project_stack (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id  INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  technology  TEXT    NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS project_paragraphs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id  INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  kind        TEXT    NOT NULL CHECK (kind IN ('overview', 'highlight')),
  body        TEXT    NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS project_images (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id  INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  src         TEXT    NOT NULL,             -- path under /images/projects/
  alt         TEXT    NOT NULL,             -- alt text for screen readers
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS messages (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name     TEXT    NOT NULL,
  email         TEXT    NOT NULL,
  organization  TEXT,
  reason        TEXT    NOT NULL,
  contact_time  TEXT    NOT NULL,
  message       TEXT    NOT NULL,
  created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
);