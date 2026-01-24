import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"

import axios from 'axios'
import toast from 'react-hot-toast'
function Login() {
  const navigate=useNavigate()
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
console.log(watch("example"))
  const onSubmit = async(data) =>{
    console.log(data);
     const API=import.meta.env.VITE_API_URL
    const UserInfo={
      email:data.email,
      password:data.password
    }
 try {
  const res = await axios.post(`${API}/user/login`,UserInfo)
  if(res.data){
 toast.success('Successfully Logged In!');
    setTimeout(()=>{
    
       
       
    localStorage.setItem('NewUser',JSON.stringify(res.data.user))
 window.location.reload()
},1000)
navigate('/',{replace:true})
    document.getElementById("my_modal_5").close()
  }else{
 toast.error('Somthing Went Wrong');


  }
 } catch (error) {
  if(error.response){
    toast.error(`${error.response.data.message}`)
   
  }else{
   toast.error('This is an Server error!');
   
  }
 }
  }
  return (
    <div>
      <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Login</h3>
    <form  onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
      <div>
        <label className="block text-gray-700 dark:text-gray-200 font-medium mb-1" htmlFor="email">
          E-mail
        </label>
        <input
        
        {...register("email", { required: true })}
          type="email"
          id="email"
          placeholder="Enter E-mail"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
         {errors.email && <span className='text-red-600'>Email is required*</span>}
      </div>

      <div className="relative">
        <label className="block text-gray-700 dark:text-gray-200 font-medium mb-1" htmlFor="password">
          Password
        </label>
        <input
        {...register("password", { required: true })}
          type= "password"
          id="password"
          placeholder="Enter Password"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {errors.password && <span className='text-red-500'>  Password is required*</span>}
        <button
          type="button"
          className="absolute right-3 top-[2.2rem] text-gray-500 dark:text-gray-300"
         
        >
         
        </button>
      </div>

  
      <button
      
        type="submit"
        className=" w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
      >
        Login
      </button>

      <p className="text-center text-gray-600 dark:text-gray-300">
        Don't have an account?{" "}
    <Link to='/signup'
         className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
          Sign Up
        
    </Link>
      </p>
    </form>
    <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Close</button>
      </form>
    </div>
  </div>
</dialog>
    </div>
  )
}

export default Login
