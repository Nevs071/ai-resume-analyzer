
import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors());
app.use(express.json());

// Simple request logger (helps debug)
app.use((req, _res, next) => {
  console.log(`[REQ] ${req.method} ${req.url}`);
  next();
});

// Multer: keep file in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "resume-analyzer-api",
    ts: new Date().toISOString(),
  });
});

// Helpful hint if you open it in a browser
app.get("/api/extract", (_req, res) => {
  res
    .status(405)
    .send("Use POST with form-data: key 'file' (type File) to upload a PDF.");
});

// Upload endpoint (this is what Postman should hit)
app.post("/api/extract", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ ok: false, message: "No file uploaded. Key must be 'file'." });
  }
  const { originalname, mimetype, size } = req.file;
  res.json({
    ok: true,
    message: "File received successfully",
    filename: originalname,
    contentType: mimetype,
    size,
  });
});

// Error handler (for multer errors, etc.)
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(400).json({ ok: false, message: err.message || "Upload error" });
});

const PORT = process.env.PORT || 8001; // or 8002 if you changed it
app.listen(PORT, () =>
  console.log(`API listening on http://0.0.0.0:${PORT}`)
);
// before your routes
app.use((req, res, next) => {
  // remove percent-encoded or raw trailing whitespace/newlines
  req.url = req.url.replace(/(%0A|%0D)+$/i, '').replace(/\s+$/g, '');
  next();
});
