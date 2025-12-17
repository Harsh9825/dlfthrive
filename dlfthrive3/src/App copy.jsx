import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Pages/Home'
import Footer from './components/Footer/Footer'
import { Route, Routes } from 'react-router-dom'
import Privacy from './components/Pages/Privacy'
import Terms from './components/Pages/Terms'
import Gurugram from './components/Pages/Gurugram'


function App() {

  return (
    <div className='app'>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/policy' element={<Privacy/>}/>
      <Route path='/terms' element={<Terms/>}/>
    </Routes>
    
    <Routes>
      <Route path='/gurugram' element={<Gurugram/>}/>
    </Routes>
      
    <Footer/>
  
    </div>
  )
}

export default App
