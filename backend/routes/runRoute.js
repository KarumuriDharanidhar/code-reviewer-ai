const express = require("express");
const router = express.Router();

const { runCode } = require("../services/runService");

router.post("/", async (req, res) => {
  try {
    const { code, language, stdin } = req.body;
    console.log({
      language,
      stdin,
      code,
    });

    const output = await runCode(code, language, stdin);

    res.json({
      success: true,
      output,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;