const express = require("express");
const router = express.Router();

const { reviewCode } = require("../services/reviewService");

router.post("/", async (req, res) => {
  try {
    const { code, language } = req.body;

    const review = await reviewCode(code, language);

    res.json({
      success: true,
      review,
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