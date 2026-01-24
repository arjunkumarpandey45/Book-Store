import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import userRouter from "./route/userRouter.js";
import bookrouter from "./route/bookRoute.js";
import searchRouter from "./route/searchRoute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Correct env variable names
const URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 4000;

// ✅ Proper async MongoDB connection
mongoose.connect(URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
  });

app.use("/books", bookrouter);
app.use("/user", userRouter);
app.use("/search", searchRouter);
app.get("/test", async (req, res) => {
  const collections = await mongoose.connection.db.listCollections().toArray();
  res.json(collections);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
