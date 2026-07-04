import express from "express";
import cors from "cors";
import morgan from "morgan";
import githubRoutes from "./routes/githubRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/github", githubRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GitHub Profile Analyzer API is running 🚀",
  });
});

export default app;