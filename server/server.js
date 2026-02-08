import express from "express";
import dotenv from "dotenv";
import { explainCode } from "./openai.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

let history = [];

app.post("/explain", async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: "Code and language are required" });
    }

    const explanation = await explainCode(code, language);

    const result = { code, language, explanation };
    history.push(result);

    res.json({ explanation, history });
  } catch (error) {
    console.error("EXPLAIN ERROR:", error);
    res.status(500).json({ error: "Failed to explain code" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
