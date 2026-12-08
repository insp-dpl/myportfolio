// Opens the SQLite database, creates the tables, and seeds the projects on first run.
// Every query the site uses lives in this file, so routes never touch SQL directly.

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite"; // SQLite built into Node.js 22.13+; nothing to install
import seedProjects from "./seed-data.js";

const __dirname = import.meta.dirname;

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, "portfolio.db"));
db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
db.exec(fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8"));

// ---------- Seed (runs only when the projects table is empty) ----------
function seed() {
  const count = db.prepare("SELECT COUNT(*) AS n FROM projects").get().n;
  if (count > 0) return;

  const insertProject = db.prepare(`
    INSERT INTO projects (slug, title, tagline, category, status, context, role, github_url, live_url, sort_order)
    VALUES (@slug, @title, @tagline, @category, @status, @context, @role, @github_url, @live_url, @sort_order)`);
  const insertStack = db.prepare("INSERT INTO project_stack (project_id, technology, sort_order) VALUES (?, ?, ?)");
  const insertPara = db.prepare("INSERT INTO project_paragraphs (project_id, kind, body, sort_order) VALUES (?, ?, ?, ?)");
  const insertImage = db.prepare("INSERT INTO project_images (project_id, src, alt, sort_order) VALUES (?, ?, ?, ?)");

  // One transaction: either every project is inserted, or none are
  db.exec("BEGIN");
  try {
    seedProjects.forEach((p, i) => {
      const { lastInsertRowid: id } = insertProject.run({
        slug: p.slug, title: p.title, tagline: p.tagline, category: p.category, status: p.status,
        context: p.context, role: p.role, github_url: p.github_url, live_url: p.live_url, sort_order: i,
      });
      p.stack.forEach((tech, n) => insertStack.run(id, tech, n));
      p.overview.forEach((body, n) => insertPara.run(id, "overview", body, n));
      p.highlights.forEach((body, n) => insertPara.run(id, "highlight", body, n));
      p.images.forEach((img, n) => insertImage.run(id, img.src, img.alt, n));
    });
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  console.log(`Seeded ${seedProjects.length} projects into SQLite.`);
}
seed();

// ---------- Queries ----------
const stackFor = db.prepare("SELECT technology FROM project_stack WHERE project_id = ? ORDER BY sort_order");
const imagesFor = db.prepare("SELECT src, alt FROM project_images WHERE project_id = ? ORDER BY sort_order");
const parasFor = db.prepare("SELECT body FROM project_paragraphs WHERE project_id = ? AND kind = ? ORDER BY sort_order");

function listProjects() {
  const rows = db.prepare(`
    SELECT id, slug, title, tagline, category, status, context
    FROM projects ORDER BY sort_order`).all();
  return rows.map((row) => ({
    ...row,
    stack: stackFor.all(row.id).map((r) => r.technology),
    cover: imagesFor.all(row.id)[0] || null,
  }));
}

function getProject(slug) {
  const row = db.prepare("SELECT * FROM projects WHERE slug = ?").get(slug);
  if (!row) return null;

  // Previous / next project for the pager, wrapping around the list
  const order = db.prepare("SELECT slug, title FROM projects ORDER BY sort_order").all();
  const i = order.findIndex((p) => p.slug === slug);

  return {
    ...row,
    stack: stackFor.all(row.id).map((r) => r.technology),
    overview: parasFor.all(row.id, "overview").map((r) => r.body),
    highlights: parasFor.all(row.id, "highlight").map((r) => r.body),
    images: imagesFor.all(row.id),
    prev: order[(i - 1 + order.length) % order.length],
    next: order[(i + 1) % order.length],
  };
}

function saveMessage(m) {
  const info = db.prepare(`
    INSERT INTO messages (full_name, email, organization, reason, contact_time, message)
    VALUES (@fullName, @email, @organization, @reason, @contactTime, @message)`).run(m);
  return Number(info.lastInsertRowid);
}

export { db, listProjects, getProject, saveMessage };