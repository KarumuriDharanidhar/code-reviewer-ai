const express = require("express");
const router = express.Router();

const { explainCode } = require("../services/explainService");

router.post("/", async (req, res) => {
  try {
    const { code, language } = req.body;

    const explanation = await explainCode(code, language);

    res.json({
      success: true,
      explanation,
    });
  } catch (error) {
    console.error("Explain Error:",error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;