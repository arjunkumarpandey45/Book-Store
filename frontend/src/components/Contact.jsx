import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser"
import { ToastContainer, toast } from 'react-toastify';
function Contact() {
  const form=useRef()

  const [sent,isSent]=useState(false)
  const sendMail=(e)=>{
e.preventDefault();
emailjs.sendForm(
  "service_mkgm7gp",
  "template_y0gz66i",
  form.current,
  "k-N0Zz9Ja_7XbVk8O"
).then(()=>{
isSent(true);
form.current.reset()
toast.success("Email Sent ✅ ",{
  position:"top-right",
  autoClose:"2000",hideProgressBar:false,
})
},(error)=>{
  console.log(error)
  toast.error("Something Went Wrong 😢",{
    position:"top-right",
  autoClose:"2000",hideProgressBar:false,
  })
})
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-8">
        <ToastContainer />
        <h1 className="text-3xl font-bold text-center mb-6">
          Contact Me
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Feel free to reach out for collaborations, internships, or any queries.
        </p>

   
        <form ref={form} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

        
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

         
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              name="message"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>

     
          <button onClick={sendMail}
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

       
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Email: arjun7236201798@gmail.com</p>
          <p>Location: India</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
