import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dbConnect from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoriesRoute.js";
import postRoutes from "./routes/postRoute.js";
import bookingRoutes from "./routes/bookingRoute.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import morgan from "morgan";
import fileUpload from "express-fileupload";

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Connect to database
dbConnect();

// Middleware to parse JSON
app.use(express.json());
const allowedOrigins = ["http://localhost:5173"];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
// Middleware for file uploads
app.use(
  fileUpload({
    useTempFiles: true,
  })
);

app.use(morgan("dev"));

// Define routes
app.use("/api/auth", authRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/post", postRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/payment", paymentRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
