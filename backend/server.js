
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "resume-analyzer-api", ts: new Date().toISOString() });
});

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => console.log(`API listening on http://0.0.0.0:${PORT}`));
