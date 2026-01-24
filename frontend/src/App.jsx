
import  { Toaster } from 'react-hot-toast';
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./home/Home";
import Course from "./Course/Course";
import Signup from "./components/Signup";
import Login from "./components/Login";

import AboutBookStore from './components/About';
import Contact from './components/Contact';

function App() {
    
   
  return (
    <div className=" min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/about' element={<AboutBookStore></AboutBookStore>}></Route>
        <Route path="/course" element={<Course /> }/>
        <Route path="/signup" element={<Signup></Signup>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
      <Route path='/contact'element={<Contact></Contact>}></Route>
      </Routes>
        <Toaster></Toaster>
    </div>
  );
}

export default App;
