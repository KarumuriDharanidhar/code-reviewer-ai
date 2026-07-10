const axios = require("axios");

const languageMap = {
  cpp: 54,
  c: 50,
  java: 62,
  python: 71,
  javascript: 63,
};

async function runCode(code, language) {
  const language_id = languageMap[language];

  if (!language_id) {
    throw new Error("Unsupported language");
  }

  const response = await axios.post(
    "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
    {
      source_code: code,
      language_id,
    }
  );

  return (
    response.data.stdout ||
    response.data.stderr ||
    response.data.compile_output ||
    "Program executed successfully. No output."
  );
}

module.exports = { runCode };