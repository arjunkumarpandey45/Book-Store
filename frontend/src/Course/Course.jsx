import React from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/Footer'
import AllBooks from './AllBooks'


function Course() {
  return (
    <>
   
       <Navbar></Navbar>
    <div className='mt-10'>
        <AllBooks></AllBooks>
    </div>
    <br />      <Footer></Footer>
   
    </>
  )
}

export default Course
