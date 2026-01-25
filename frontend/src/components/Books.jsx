import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import { Link } from "react-router-dom";

function Books() {
  const [book, setbook] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ loading state

  useEffect(() => {
    const showBook = async () => {
      const API = import.meta.env.VITE_API_URL;
      try {
        setLoading(true); // start loading
        const res = await axios.get(`${API}/books`);
        setbook(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false); // stop loading
      }
    };
    showBook();
  }, []);

  const freeBooks = book.filter((book) => book.cost === "Free");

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
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <>
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold text-blue-700">📚 Free Books</h1>
        <p className="text-gray-600 mt-2">
          Explore our collection of free books and start learning today.
        </p>
      </div>

      <div className="slider-container max-w-6xl mx-auto px-6">
        <Slider {...settings}>
          {freeBooks.map((book, index) => (
            <div key={index} className="px-3">
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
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

      <Link to="/course">
        <button className="mt-12 px-5 py-2 mx-auto flex bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          All Courses
        </button>
      </Link>
    </>
  );
}

export default Books;
