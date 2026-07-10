const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function optimizeCode(code, language) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: "You are an expert software engineer specializing in code optimization."
      },
      {
        role: "user",
        content: `
Optimize this ${language} code.

Return the answer in this format:

🚀 Optimized Code

⚡ Improvements Made

📈 Time Complexity

💾 Space Complexity

✨ Best Practices

Code:

${code}
`
      }
    ],
    temperature: 0.2,
  });

  return completion.choices[0].message.content;
}

module.exports = { optimizeCode };