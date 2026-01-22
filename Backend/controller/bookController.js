import Book from "../Model/BookModel.js"

export const getBook= async(req,res)=>{
  try {
    const Books=await Book.find()
    res.status(200).json(Books)
  } catch (error) {
    console.log(`gyaa`);
    res.status(500).json(error)
  }
}