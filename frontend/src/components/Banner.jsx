import React from "react";
import image from '../../public/img.webp'
function Banner() {
  return (
    <section className="bg-gradient-to-red from-blue-50 to-pink-50 py-20">
      <div className="max-w-screen-2xl mx-auto md:px-20 px-6 flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 order-2 md:order-1">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
           Explore a world of knowledge and imagination.{" "}
            <span className="text-red-500">Just Check Out...</span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl">
            Explore our awesome library of free books and start learning today!
          </p>

          
         
          
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 order-1 md:order-2">
          <img
            src={image}            alt="Book Lover"
            className="w-full h-auto rounded-3xl shadow-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Banner;

