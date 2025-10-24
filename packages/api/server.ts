import express from "express";
import cors from "cors";
import { add, load, save, Video } from "./db.js";

const PORT = 27123; // change if needed
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/list", (_, res) => res.json(load()));

app.post("/api/add", (req, res) => {
  const { id, url, title } = req.body;
  if (!id || !url) return res.status(400).json({ ok: false, error: "id/url missing" });
  add({ id, url, title: title || url, selected: false, added_at: new Date().toISOString() });
  res.json({ ok: true });
});

app.post("/api/update", (req, res) => {
  const { videos } = req.body as { videos: Video[] };
  if (!Array.isArray(videos)) return res.status(400).json({ ok: false, error: "videos array missing" });
  save(videos);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`DB server on http://localhost:${PORT}`));
