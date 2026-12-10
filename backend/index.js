const express = require("express");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const legendaryCars = require("./legendaryCars");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

const trackedPages = new Set([
  "/",
  "/Events",
  "/LegendaryCars",
  "/Restorations",
  "/About",
  "/Contact",
  "/MentionsLegales",
]);
const viewsFile = process.env.VIEWS_DATA_FILE
  ? path.resolve(process.env.VIEWS_DATA_FILE)
  : path.join(__dirname, "data", "page-views.json");
const emptyStats = () => ({ total: 0, pages: {} });

function readStats() {
  try {
    return JSON.parse(fs.readFileSync(viewsFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Could not read page view counts:", error.message);
    }
    return emptyStats();
  }
}

function writeStats(stats) {
  fs.mkdirSync(path.dirname(viewsFile), { recursive: true });
  fs.writeFileSync(viewsFile, `${JSON.stringify(stats, null, 2)}\n`);
}

function matchesDashboardPassword(candidate, expected) {
  const candidateBuffer = Buffer.from(candidate);
  const expectedBuffer = Buffer.from(expected);
  return (
    candidateBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(candidateBuffer, expectedBuffer)
  );
}

app.get("/api", (req, res) => {
  res.json({message:"Hello from Api!"});
});

app.get("/api/legendary-cars", (req, res) => {
  res.set("Cache-Control", "no-cache");
  return res.json(legendaryCars);
});

app.post("/api/views", (req, res) => {
  const { path: pagePath } = req.body || {};
  if (!trackedPages.has(pagePath)) {
    return res.status(400).json({ error: "invalid_page" });
  }

  const stats = readStats();
  stats.total += 1;
  stats.pages[pagePath] = (stats.pages[pagePath] || 0) + 1;
  writeStats(stats);
  return res.status(204).end();
});

app.get("/api/views/stats", (req, res) => {
  const expectedPassword = process.env.VIEWS_DASHBOARD_PASSWORD;
  if (!expectedPassword) {
    return res.status(503).json({ error: "stats_unconfigured" });
  }

  const authorization = req.get("authorization") || "";
  const candidatePassword = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";

  if (!matchesDashboardPassword(candidatePassword, expectedPassword)) {
    return res.status(401).json({ error: "unauthorized" });
  }

  res.set("Cache-Control", "no-store");
  return res.json(readStats());
});

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
