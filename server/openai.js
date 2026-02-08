import dotenv from "dotenv";
import OpenAI from "openai";
import { buildPrompt } from "./prompt.js";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

export async function explainCode(code, language) {
  const prompt = buildPrompt(code, language);

  const response = await client.responses.create({
    model: "llama-3.1-8b-instant",
    input: prompt
  });

  return response.output_text;
}
