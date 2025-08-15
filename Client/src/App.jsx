import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Website from './pages/Website'

const App = () => {
  return (
    <div>
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/website-development" element={<Website/>} />
     </Routes>
    </div>
  )
}

export default App
