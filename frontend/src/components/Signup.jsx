import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Login from "./Login";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
function Signup() {
  const navigate=useNavigate()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  console.log(watch("example"));
  const onSubmit = async (data) => {
     const API=import.meta.env.VITE_API_URL
    const userInfo = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
    };
    try {
      const res = await axios.post(
        `${API}/user/signup`,
        userInfo,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (res.data ) {
        toast.success("Account Created");
         localStorage.setItem('NewUser',JSON.stringify(res.data.CurrUser))
        setTimeout(() => {
           navigate('/', {replace:true});
           window.location.reload()
        
        }, 1000);
      
      } else {
        toast.error(res.data.message || "⚠️ Something went wrong.");
      }
    } catch (error) {
      if (error.response) {
        toast.error(`${error.response.data.message}`);
      } else {
        toast.error("⚠️ Server not responding. Try again later.");
      }
    }
  };

  return (
    <>
      <div>
        <div className="">
          <h3 className="font-bold text-lg mx-auto w-1/3 mt-7">
            Create a Account
          </h3>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4"
          >
            <div>
              <label
                className="block text-gray-700 dark:text-gray-200 font-medium mb-1"
                htmlFor="email"
              >
                Name
              </label>
              <input
                {...register("fullName", { required: true })}
                type="text"
                id="name"
                placeholder="Enter Name"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              {errors.fullName && (
                <span className="text-red-600">Name is required*</span>
              )}
            </div>
            <div>
              <label
                className="block text-gray-700 dark:text-gray-200 font-medium mb-1"
                htmlFor="email"
              >
                E-mail
              </label>
              <input
                {...register("email", { required: true })}
                type="email"
                id="email"
                placeholder="Enter E-mail"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              {errors.email && (
                <span className="text-red-600">Email is required*</span>
              )}
            </div>

            <div className="relative">
              <label
                className="block text-gray-700 dark:text-gray-200 font-medium mb-1"
                htmlFor="password"
              >
                Password
              </label>
              <input
                {...register("password", { required: true })}
                type="password"
                id="password"
                placeholder="Create a Password"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              {errors.password && (
                <span className="text-red-600">Password is required*</span>
              )}
              <button
                type="button"
                className="absolute right-3 top-[2.2rem] text-gray-500 dark:text-gray-300"
              ></button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-300  hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Create Acoount
            </button>
            <p className="text-center text-gray-600 dark:text-gray-300">
              Already Have an Account?{" "}
              <button
                className=""
                type="button"
                onClick={() =>
                  document.getElementById("my_modal_5").showModal()
                }
              >
                <a className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                  Login
                </a>
             
              </button>
             
            </p>
               
          </form>
           <Login />
          <div>
            <Link to="/">
              <span className=" bg-blue-900 mx-auto w-1/6 mt-6 hover:bg-blue-700 flex justify-center  text-white font-semibold py-2 px-4 rounded-lg transition">
                Home
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
