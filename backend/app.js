import express from "express";
import cors from "cors"; // Ensure this is installed via 'npm install cors'
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";

const app = express();

// 💡 CRUCIAL: These two lines must come BEFORE your app.use('/api/...') lines!
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("API Online"));
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.listen(5000, () => console.log("Server is running on port 5000"));
