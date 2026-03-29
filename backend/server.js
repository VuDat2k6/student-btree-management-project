// backend/server.js
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { studentDatabase } from "./services/studentDatabase.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const frontendDist = path.join(__dirname, "../frontend/dist");
app.use(express.static(frontendDist));

app.get("/api/database/status", (req, res) => {
  res.json(studentDatabase.getStatus());
});

app.post("/api/students", (req, res) => {
  try {
    res.json(studentDatabase.addStudent(req.body));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/students/:id", (req, res) => {
  try {
    res.json(studentDatabase.deleteStudent(req.params.id));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/api/students/search", (req, res) => {
  try {
    const { type, query } = req.query;
    let results = [];

    if (type === "id") {
      results = studentDatabase.searchById(query || "");
    } else if (type === "name") {
      results = studentDatabase.searchByName(query || "");
    } else {
      return res.status(400).json({ error: "Loại tìm kiếm không hợp lệ." });
    }

    res.json({ results });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.use((req, res) => {
  res.sendFile(path.join(frontendDist, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});