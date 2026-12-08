// Express server: JSON API backed by SQLite, plus the built React app.
//   GET  /api/projects         -> list for the Projects page and home page
//   GET  /api/projects/:slug   -> one project with stack, overview, highlights, images
//   POST /api/messages         -> contact form; validated here, then saved to SQLite
//   GET  /api/health           -> quick check that the server and database are up

import path from "node:path";
import express from "express";
import { db, listProjects, getProject, saveMessage } from "./db.js";
import { validateContact } from "./validate.js";

const __dirname = import.meta.dirname;

const app = express();
const PORT = process.env.PORT || 3000;
const DIST = path.join(__dirname, "..", "dist");

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

// Basic security headers
app.use((req, res, next) => {
  res.set("X-Content-Type-Options", "nosniff");
  res.set("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// ---------- API ----------
app.get("/api/health", (req, res) => {
  const { n } = db.prepare("SELECT COUNT(*) AS n FROM projects").get();
  res.json({ ok: true, projects: n });
});

app.get("/api/projects", (req, res) => {
  res.json(listProjects());
});

app.get("/api/projects/:slug", (req, res) => {
  const project = getProject(req.params.slug);
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});

// Simple in-memory rate limit: 5 messages per IP per 10 minutes
const recent = new Map();
function tooMany(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > 5;
}

app.post("/api/messages", (req, res) => {
  if (tooMany(req.ip)) {
    return res.status(429).json({ error: "Too many messages. Please try again later." });
  }

  const body = req.body || {};
  const errors = validateContact(body); // server-side validation
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: "Please fix the highlighted fields.", errors });
  }

  const id = saveMessage({
    fullName: body.fullName.trim(),
    email: body.email.trim(),
    organization: (body.organization || "").trim(),
    reason: body.reason,
    contactTime: body.contactTime,
    message: body.message.trim(),
  });
  res.status(201).json({ ok: true, id });
});

app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// ---------- React app ----------
app.use(express.static(DIST, { index: false, maxAge: "1h" }));

// Any other route (e.g. /projects/sports-rag) returns index.html; React Router shows the right page.
// Missing files (anything with an extension, like /images/x.png) get a real 404 instead.
app.get(/.*/, (req, res) => {
  if (path.extname(req.path)) return res.status(404).end();
  res.sendFile(path.join(DIST, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Portfolio running on http://localhost:${PORT}`);
});