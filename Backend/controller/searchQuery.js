import Book from "../Model/BookModel.js";

export const searchBook = async (req, res) => {
  try {
    const { search } = req.query;

    // Corrected the regex option
    const Books = search
      ? await Book.find({ title: { $regex: search, $options: "i" } })
      : await Book.find();

    res.json(Books);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
