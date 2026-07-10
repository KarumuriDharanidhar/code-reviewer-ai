const express = require("express");
const router = express.Router();

const { optimizeCode } = require("../services/optimizeService");

router.post("/", async (req, res) => {
  console.log("✅ Optimize API called");

  try {
    const { code, language } = req.body;

    console.log("Language:", language);

    const optimized = await optimizeCode(code, language);

    console.log("✅ Groq Response Received");

    res.json({
      success: true,
      optimized,
    });

  } catch (error) {
    console.error("❌ Optimize Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;