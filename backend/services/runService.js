const axios = require("axios");

const languageMap = {
  cpp: 54,
  c: 50,
  java: 62,
  python: 71,
  javascript: 63,
};

async function runCode(code, language, stdin = "") {
  const language_id = languageMap[language];

  if (!language_id) {
    throw new Error("Unsupported language");
  }
console.log("Sending to Judge0:", {
  language_id,
  stdin,
});
console.log("===== JUDGE0 REQUEST =====");
console.log("Language ID:", language_id);
console.log("STDIN:", JSON.stringify(stdin));
console.log("==========================");
  const response = await axios.post(
    "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
    {
      source_code: code,
      language_id,
      stdin,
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