import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Express
// =============================================================================

// Middlewares
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
  })
);
app.use(express.json());

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
