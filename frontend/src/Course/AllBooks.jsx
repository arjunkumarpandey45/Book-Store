import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import Slider from "react-slick";

function AllBooks() {
  const [book, setbook] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ loading state

  useEffect(() => {
    const getBook = async () => {
      const API = import.meta.env.VITE_API_URL;
      try {
        setLoading(true); // start loading
        const res = await axios.get(`${API}/books`);
        setbook(res.data);
      } catch (error) {
        console.log("error", error);
      } finally {
        setLoading(false); // stop loading (success/error dono me)
      }
    };
    getBook();
  }, []);

  const paidBooks = book.filter((b) => b.cost !== "Free");
  const FreeBook = book.filter((b) => b.cost === "Free");

  const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 2500,
  pauseOnHover: true,
  arrows: false, // mobile UX better
  slidesToShow: 3,
  slidesToScroll: 1,

  responsive: [
    {
      breakpoint: 1024, // tablets / small laptops
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768, // tablets
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480, // mobile
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};


  // ✅ LOADING UI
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
      <div className="flex items-center justify-center mt-20 px-4">
        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-10 text-center max-w-lg">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-3">
            📚 Welcome to BookVerse
          </h1>
          <p className="text-gray-700 text-base sm:text-lg">
            Explore a world full of knowledge and imagination. Find your next
            favorite book today!
          </p>
        </div>
      </div>

      {/* FREE BOOKS */}
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold text-green-700">📚 Free Books</h1>
        <p className="text-gray-600 mt-2">
          Explore our collection of free books and start learning today.
        </p>
      </div>

      <div className="slider-container max-w-6xl mx-auto px-6">
        <Slider {...settings}>
          {FreeBook.map((book, index) => (
            <div key={index} className="px-3">
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all">
                <img
                  src={book.img}
                  alt={book.title}
                  className="w-full h-48 object-contain p-4"
                />
                <div className="p-4 text-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {book.title}
                  </h2>
                  <p className="text-sm text-black">{book.category}</p>
                  <p className="text-green-600 font-bold mt-2">{book.cost}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* PAID BOOKS */}
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold text-red-700">📚 Paid Books</h1>
        <p className="text-gray-600 mt-2">
          Explore our collection of paid books and start learning today.
        </p>
      </div>

      <div className="slider-container max-w-6xl mx-auto px-6">
        <Slider {...settings}>
          {paidBooks.map((book, index) => (
            <div key={index} className="px-3">
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all">
                <img
                  src={book.img}
                  alt={book.title}
                  className="w-full h-48 object-contain p-4"
                />
                <div className="p-4 text-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {book.title}
                  </h2>
                  <p className="text-sm text-gray-500">{book.category}</p>
                  <p className="text-green-600 font-bold mt-2">{book.cost}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* BACK */}
      <Link to="/">
        <button className="mt-12 px-5 py-2 mx-auto flex bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Back To Home
        </button>
      </Link>
    </>
  );
}

export default AllBooks;
