import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const showBook = async () => {
      try {
        const API = import.meta.env.VITE_API_URL;
        const res = await axios.get(`${API}/books`);
        setBooks(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    showBook();
  }, []);

  const freeBooks = books.filter((b) => b.cost === "Free");

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <>
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold text-blue-700">Free Books</h1>
        <p className="text-gray-600 mt-2">
          Swipe to explore free books
        </p>
      </div>

      {/* SLIDER (NO SLICK) */}
      <div
        className="
          flex gap-6 px-4
          overflow-x-auto
          scroll-smooth
          snap-x snap-mandatory
          scrollbar-hide
        "
      >
        {freeBooks.map((book) => (
          <div
            key={book._id}
            className="
              snap-center
              min-w-[85%]
              sm:min-w-[45%]
              lg:min-w-[30%]
              xl:min-w-[22%]
            "
          >
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={book.img}
                alt={book.title}
                className="w-full h-40 sm:h-48 object-contain p-4"
              />
              <div className="p-4 text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                  {book.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {book.category}
                </p>
                <p className="text-green-600 font-bold mt-2">
                  {book.cost}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link to="/course">
        <button className="mt-12 px-5 py-2 mx-auto flex bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          All Courses
        </button>
      </Link>
    </>
  );
}

export default Books;
