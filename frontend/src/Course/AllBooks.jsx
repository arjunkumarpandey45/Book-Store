import React from "react";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios"
import Slider from "react-slick";

import { useState } from "react";
import { useEffect } from "react";
import App from "../App";
function AllBooks() {
  const [book,setbook]=useState([])
  useEffect(()=>{
    const getBook=async()=>{
      const API=import.meta.env.VITE_API_URL
try {
  const res=await axios.get(`${API}/books`)
  console.log(`res`, res);
  setbook(res.data)
} catch (error) {
  console.log(`error`, error);
}
    }
    getBook()
  },[])
  const paidBooks = book.filter((paid) => paid.cost !== "Free");
  const FreeBook = book.filter((paid) => paid.cost == "Free");
  console.log("ALL BOOKS:", FreeBook);
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, slidesToScroll: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <>
      <div className="flex items-center justify-center mt-20 px-4">
        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-10 text-center max-w-lg">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-3">
            📚 Welcome to BookVerse
          </h1>
          <p className=" text-gray-700 text-base sm:text-lg">
            Explore a world full of knowledge and imagination. Find your next
            favorite book today!
          </p>
        </div>
      </div>

      <div className="text-center py-10"  order-3="true">
        <h1 className="text-3xl font-bold text-green-700">📚 Free Books</h1>
        <p className="text-gray-600 mt-2 dark:text-white">
          Explore our collection of All Free books and start learning today.
        </p>
      </div>

      <div className="slider-container max-w-6xl mx-auto px-6">
        <Slider {...settings}>
          {FreeBook.map((book, index) => (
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
                  <p className="text-sm text-black">{book.category}</p>
                  <p className="text-green-600 font-bold mt-2">{book.cost}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="text-center py-10"  order-3="true">
        <h1 className="text-3xl font-bold text-red-700">📚 PAID Books</h1>
        <p className="text-gray-600 mt-2">
          Explore our collection of All Paid books and start learning today.
        </p>
      </div>

      <div className="slider-container max-w-6xl mx-auto px-6">
        <Slider {...settings}>
          {paidBooks.map((book, index) => (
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
      <Link to="/">
        {" "}
        <button className="mt-12 px-5 py-2 mx-auto flex justify-around  bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Back To Home
        </button>
      </Link>
    </>
  );
}

export default AllBooks;
