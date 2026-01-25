import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AllBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBooks = async () => {
      try {
        const API = import.meta.env.VITE_API_URL;
        const res = await axios.get(`${API}/books`);
        setBooks(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    getBooks();
  }, []);

  const freeBooks = books.filter((b) => b.cost === "Free");
  const paidBooks = books.filter((b) => b.cost !== "Free");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <>
      {/* HERO */}
      <div className="flex justify-center mt-20 px-4">
        <div className="bg-white rounded-2xl shadow-md p-8 text-center max-w-xl">
          <h1 className="text-4xl font-bold text-blue-700 mb-3">
            Welcome to BookVerse
          </h1>
          <p className="text-gray-700">
            Explore books by sliding — smooth and responsive.
          </p>
        </div>
      </div>

      {/* FREE BOOKS SLIDER */}
      <Section title="Free Books" color="text-green-700" books={freeBooks} />

      {/* PAID BOOKS SLIDER */}
      <Section title="Paid Books" color="text-red-700" books={paidBooks} />

      {/* BACK */}
      <Link to="/">
        <button className="mt-16 mb-10 px-6 py-2 mx-auto flex bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Back To Home
        </button>
      </Link>
    </>
  );
}

function Section({ title, color, books }) {
  return (
    <section className="mt-16">
      <h2 className={`text-3xl font-bold text-center mb-6 ${color}`}>
        {title}
      </h2>

      {/* SLIDER */}
      <div className="
        flex gap-6 overflow-x-auto px-4
        scroll-smooth snap-x snap-mandatory
        scrollbar-hide
      ">
        {books.map((book) => (
          <div
            key={book._id}
            className="
              min-w-[85%]
              sm:min-w-[45%]
              lg:min-w-[30%]
              xl:min-w-[22%]
              snap-center
              bg-white rounded-2xl shadow-md hover:shadow-xl transition
            "
          >
            <img
              src={book.img}
              alt={book.title}
              className="w-full h-40 object-contain p-4"
            />
            <div className="p-4 text-center">
              <h3 className="font-semibold">{book.title}</h3>
              <p className="text-sm text-gray-500">{book.category}</p>
              <p className="text-green-600 font-bold mt-2">
                {book.cost}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AllBooks;
