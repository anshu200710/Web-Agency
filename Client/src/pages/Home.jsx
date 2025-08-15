import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import Process from '../components/Process'
import CTASection from '../components/CTA'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Services/>
      <Process/>
      <CTASection/>
      <Footer/>
    </div>
  )
}

export default Home
