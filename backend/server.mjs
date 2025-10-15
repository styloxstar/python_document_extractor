import express from "express";
import multer from "multer";
import cors from "cors";
import axios from "axios";

import path from "path";
import fs from "fs";

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

app.post("/extract", upload.single("file"), async (req, res) => {
  try {

    console.log("Received file:", req.file);
    if (!req.file) {
      return res.status(400).json({ error: "Missing file upload" });
    }
    const tempFilePath = req.file.path;
    const originalname = req.file.originalname;

    console.log("Sending file to Python:", tempFilePath);

    const response = await axios.post("http://localhost:4444/extract", {
      file_path: path.resolve(tempFilePath),
      filename: originalname,
    });

    fs.unlinkSync(tempFilePath);
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Extraction failed" });
  }
});

app.listen(5000, () => console.log("Express server running on port 5000"));
