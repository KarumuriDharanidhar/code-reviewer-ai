const express = require("express");
const router = express.Router();

const { runCode } = require("../services/runService");

router.post("/", async (req, res) => {
  try {
    const { code, language } = req.body;

    const output = await runCode(code, language);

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