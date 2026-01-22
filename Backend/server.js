import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors"
import userRouter from "./route/userRouter.js";
import bookrouter from "./route/bookRoute.js";
import searchRouter from "./route/searchRoute.js"
dotenv.config();
const URI = process.env.MongoURI;
const app = express();
app.use(cors())
app.use(express.json())
const Port = process.env.Port || 4000;
try{
mongoose.connect(URI);
 console.log("Connected")
}catch{
console.log("Connection Error")
}
app.use("/books",bookrouter)
app.use("/user",userRouter)
app.use("/search",searchRouter)
app.listen(Port, () => {
  console.log(`yeg${Port}`);
});
