import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Pages/Home';
import Footer from './components/Footer/Footer';
import { Route, Routes, useLocation } from 'react-router-dom';
import Privacy from './components/Pages/Privacy';
import Terms from './components/Pages/Terms';
import Gurugram from './components/Pages/Gurugram';
import Chennai from './components/Pages/chennai';
import Club from './components/Pages/Club';

function AppContent() {
  const location = useLocation();

  // Hide header/footer on this page
  const hideHeaderFooter = location.pathname === '/gurugram' || location.pathname === '/chennai' ;

  return (
    <div className='app'>
      {!hideHeaderFooter && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/policy' element={<Privacy />} />
        <Route path='/terms' element={<Terms />} />
        <Route path='/gurugram' element={<Gurugram />} />
        <Route path='/chennai' element={<Chennai />} />
        <Route path='/club' element={<Club/>}/>
      </Routes>

      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AppContent />
  );
}
