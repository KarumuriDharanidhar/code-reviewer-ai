const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function explainCode(code, language) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "You are an expert programming teacher."
      },
      {
        role: "user",
        content: `
Explain this ${language} code.

Include:
1. What it does
2. Step-by-step explanation
3. Time Complexity
4. Space Complexity

Code:

${code}
        `,
      },
    ],
    temperature: 0.2,
  });

  return completion.choices[0].message.content;
}

module.exports = { explainCode };