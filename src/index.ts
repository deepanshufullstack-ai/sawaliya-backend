import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import borrowerRoutes from "./routes/borrower.routes";
import { AppDataSource } from "./config/data-source";

dotenv.config();

const PORT = process.env.PORT || 4000;
const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(process.cwd(), UPLOAD_DIR)));

app.use("/api/borrowers", borrowerRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized.");
    app.listen(PORT, () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
    process.exit(1);
  });
