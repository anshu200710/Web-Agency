import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Website from './pages/Website'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/website" element={<Website />} />
     </Routes>
    </div>
  )
}

export default App
