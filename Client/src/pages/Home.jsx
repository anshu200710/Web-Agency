import React from 'react'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import Process from '../components/Process'
import CTASection from '../components/CTA'
import Footer from '../components/Footer'
import Testimonials from '../components/Testimonials'
import ContactForm from '../components/ContactForm'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Services/>
      <Process/>
      <Testimonials/>
      {/* <About/>
      <CTASection/> */}
      <ContactForm/>
      <Footer/>
    </div>
  )
}

export default Home
