export function buildPrompt(code, language) {
  return `
You are a senior software engineer.

Explain the following ${language} code in plain English in 2–4 sentences.

Rules:
- Do NOT guess missing behavior
- If something is unclear, say so
- Focus on what the code does, not how to rewrite it
- If time or space complexity is obvious, mention it briefly
- If complexity cannot be reliably inferred, explicitly say so

Code:
${code}
`;
}
