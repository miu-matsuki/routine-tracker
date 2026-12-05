import express from "express";
import cors from "cors";
import { pool } from "./db.js";
const app = express();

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

app.get("/api/routines", async(req,res)=>{
  try {
    const result = await pool.query(
      "SELECT id,name FROM routines ORDER BY id",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: "Database error"});
  }
});

//POST
app.post("/api/routines", async(req, res)=>{
  const name = req.body?.name?.trim();
  if(!name){
    return res.status(400).json({error:"name is required"});
  }
  try {
    const result = await pool.query(
      "INSERT INTO routines (name) VALUES ($1) RETURNING id, name",[name],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: "Database error"});
  }
});

app.delete("/api/routines/:id", async(req,res)=>{
  try {
    const result = await pool.query("DELETE FROM routines WHERE id = $1", [
      req.params.id,
    ]);
    if(result.rowCount === 0){
      return res.status(404).json({error:"Routine not found"});
    }
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({error:"Database error"});
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});