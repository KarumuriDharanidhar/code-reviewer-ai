const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function reviewCode(code, language) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "You are an expert software engineer. Review code professionally."
      },
      {
        role: "user",
        content: `
Review this ${language} code.

Provide:
1. Bugs
2. Suggestions
3. Time Complexity
4. Space Complexity
5. Optimized Code

Code:

${code}
        `,
      },
    ],
    temperature: 0.3,
  });

  return completion.choices[0].message.content;
}

module.exports = { reviewCode };