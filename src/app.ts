import dotenv from "dotenv";
dotenv.config();

import express from "express";
import profileRoute from "./routes/profile";
import rateLimit from "express-rate-limit";

const app = express();
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(express.json());
app.use(limiter);
app.get("/", (req, res) => {
  res.redirect("/me");
});
app.use(profileRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
