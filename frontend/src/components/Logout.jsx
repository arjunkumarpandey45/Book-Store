import React from 'react'
import { useAuth } from './Context/useAuth'
import toast from 'react-hot-toast'
import { Navigate, useNavigate } from 'react-router-dom'

function Logout() {
  const navigate=useNavigate()
  const [Authuser,setAuthUser]=useAuth()
  const logout=()=>{
     setAuthUser(localStorage.removeItem('NewUser'))
     toast.success("Logged Out")
    setTimeout(()=>{
      navigate('/',{replace:true})
    },1000)
  }
  return (
    <>
    <button
  onClick={logout} // logs out user
  className=" w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
>
  Logout
</button>

    </>
  )
}

export default Logout
