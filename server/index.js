import { getStreak } from "./streak.js";
import express from "express";
import cors from "cors";
import { pool } from "./db.js";
const app = express();
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

app.use(cors());
app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM routines");
    res.json({ routines: Number(result.rows[0].count) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});
const PORT = process.env.PORT || 3000;

app.get("/api/routines", async (req, res) => {
  const today = req.query.date;

  if (!DATE_PATTERN.test(today)) {
    return res.status(400).json({ error: "date must be YYYY-MM-DD" });
  }
    try {
    const result = await pool.query(`
      SELECT
        r.id,
        r.name,
        COALESCE(
          ARRAY_AGG(TO_CHAR(c.check_date, 'YYYY-MM-DD')) FILTER (WHERE c.id IS NOT NULL),
          '{}'
        ) AS dates
      FROM routines r
      LEFT JOIN checkins c ON c.routine_id = r.id
      GROUP BY r.id
      ORDER BY r.id
    `);

    const routines = result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      doneToday: row.dates.includes(today),
      streak: getStreak(row.dates, today),
    }));

    res.json(routines);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST
app.post("/api/routines", async (req, res) => {
  const name = req.body?.name?.trim();
  if (!name) {
    return res.status(400).json({ error: "name is required" });
  }
  try {
    const result = await pool.query(
      "INSERT INTO routines (name) VALUES ($1) RETURNING id, name",
      [name],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.delete("/api/routines/:id", async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM routines WHERE id = $1", [
      req.params.id,
    ]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Routine not found" });
    }
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST check-in  body: { "date": "2026-12-06" }
app.post("/api/routines/:id/checkins", async (req, res) => {
  const date = req.body?.date;

  if (!DATE_PATTERN.test(date)) {
    return res.status(400).json({ error: "date must be YYYY-MM-DD" });
  }

  try {
    await pool.query(
      `INSERT INTO checkins (routine_id, check_date) VALUES ($1, $2)
       ON CONFLICT (routine_id, check_date) DO NOTHING`,
      [req.params.id, date],
    );
    res.status(201).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// DELETE check-in
app.delete("/api/routines/:id/checkins/:date", async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM checkins WHERE routine_id = $1 AND check_date = $2",
      [req.params.id, req.params.date],
    );
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
