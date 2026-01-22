// Search.jsx
import axios from "axios";
import React, { useState, useEffect } from "react";

function Search({ search }) {
  const [books, setBook] = useState([]);

  useEffect(() => {
    if (!search) return setBook([]);
    const fetchSearch = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/search?search=${search}`);
        setBook(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchSearch();
  }, [search]);

  if (!search) return null;

  return (
    <ul className="absolute bg-white shadow-md mt-1 w-full max-h-60 overflow-y-auto z-50 rounded-md">
      {books.map((book) => (
        <li key={book._id} className="p-2 hover:bg-gray-100 cursor-pointer">
          {book.title} - <i>{book.author}</i>
        </li>
      ))}
      {books.length === 0 && <li className="p-2 text-gray-500">No results found</li>}
    </ul>
  );
}

export default Search;
