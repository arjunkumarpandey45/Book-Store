import React from 'react'
import Navbar from '../components/navbar'
import Banner from '../components/Banner'
import Books from '../components/Books'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
   <Navbar></Navbar>
    <Banner></Banner>
    <Books></Books>
    <br />
    <Footer></Footer>
    </>
  )
}

export default Home
