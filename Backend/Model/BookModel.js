import mongoose from "mongoose";

const bookSchema=mongoose.Schema({
  title:String,
  cost:String,
  category:String,
  img:String
})
const Book=mongoose.model("book",bookSchema)
export default Book;