require("dotenv").config();
const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let supabase = null;
if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
}

app.get("/api/students", async (_req, res) => {
  if (!supabase) return res.status(503).json({ error: "Add Supabase credentials to your .env file first." });
  const { data, error } = await supabase
    .from("students")
    .select("id, name, email, phone, course_id, created_at")
    .order("created_at", { ascending: false });
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.post("/api/students", async (req, res) => {
  if (!supabase) return res.status(503).json({ error: "Add Supabase credentials to your .env file first." });
  const { name, email, phone, course_id } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Name and email are required." });

  const { data, error } = await supabase
    .from("students")
    .insert([{ name, email, phone: phone || null, course_id: course_id || null }])
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

app.delete("/api/students/:id", async (req, res) => {
  if (!supabase) return res.status(503).json({ error: "Add Supabase credentials to your .env file first." });
  const { error } = await supabase.from("students").delete().eq("id", req.params.id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Student deleted." });
});

app.listen(port, () => {
  console.log(`Student Management System running at http://localhost:${port}`);
});
