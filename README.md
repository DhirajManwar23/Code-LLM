AI-Powered Code Explainer
📌 Overview

AI-Powered Code Explainer is a simple web application that allows users to paste a JavaScript or Python code snippet and receive a concise, plain-English explanation of what the code does.
The goal of the project is to demonstrate how Large Language Models (LLMs) can be safely and effectively used to explain source code while handling accuracy, hallucinations, and API limitations.

🚀 Features

Accepts JavaScript and Python code snippets

Generates 2–4 sentence plain-English explanations

Allows users to submit multiple snippets in a single session

Displays a history of previous explanations

Graceful error handling for API failures

LLM-provider agnostic architecture (easy to switch models/providers)

🧱 Tech Stack
Frontend

HTML

CSS

Vanilla JavaScript

Backend

Node.js

Express.js

AI / LLM

Groq API (OpenAI-compatible SDK)

Model: llama-3.1-8b-instant

🏗️ System Architecture
Browser (HTML + JS)
        |
        v
Express Server (Node.js)
        |
        v
Prompt Builder
        |
        v
LLM Provider (Groq API)
        |
        v
Plain-English Explanation

Key Design Decisions

A simple web UI was chosen for easy demo and usability.

The backend is intentionally lightweight and focused on request validation and AI orchestration.

Code explanations are stored in memory to keep the MVP simple (no database required).

🧠 Prompt Strategy & Hallucination Handling

To reduce hallucinations and incorrect explanations:

The prompt explicitly instructs the model:

Not to guess missing behavior

To admit uncertainty if code is incomplete

To keep explanations short and factual

Output length is constrained

Temperature is kept low to reduce randomness

Example prompt strategy:

Focus on what the code does, not how to rewrite it

Avoid speculative behavior

🔐 Security & Configuration

API keys are stored in environment variables using dotenv

.env is excluded from version control via .gitignore

No secrets are hardcoded in the repository

⚠️ Limitations

No persistent storage (history resets on server restart)

No deep static code analysis or AST-based parsing

Explanation accuracy depends on the LLM

Time/space complexity detection is not guaranteed for all snippets

🔮 Future Improvements

Add AST-based syntax analysis for more structured explanations

Add time and space complexity detection where applicable

Diff view showing optimized code suggestions

Persist history using a database

Support additional programming languages

▶️ How to Run Locally
1. Clone the repository
git clone <your-repo-url>
cd code-llm

2. Install dependencies
npm install

3. Create .env file
GROQ_API_KEY=your_api_key_here

4. Start the server
npm start

5. Open in browser
http://localhost:3000

💬 Interview Notes

This project emphasizes:

Clear system design

Responsible AI usage

Handling real-world API constraints (quota limits, model deprecations)

Simplicity over overengineering

The system is intentionally designed to be provider-agnostic, allowing quick migration between LLM providers with minimal code changes.

👤 Author

Dhiraj Manwar

