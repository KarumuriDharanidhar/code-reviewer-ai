require("dotenv").config();
console.log("Groq Key:",process.env.GROQ_API_KEY);
const express = require("express");
const cors = require("cors");


const reviewRoute = require("./routes/reviewRoute");
const explainRoute=require("./routes/explainRoute");
const optimizeRoute=require("./routes/optimizeRoute");
const runRoute = require("./routes/runRoute");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 CodeSense AI Backend Running",
  });
});

const PORT = process.env.PORT || 5000;
app.use("/api/review",reviewRoute);
app.use("/api/explain",explainRoute);
app.use("/api/optimize",optimizeRoute);
app.use("/api/run", runRoute);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});