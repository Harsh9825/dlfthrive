import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/dlfthrive_logo.png';
import { Link } from 'react-router-dom';

function Navbar() {
  const [menu, setMenu] = useState("about-thrive");

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      if (window.scrollY > 50) {
        header.classList.add("sticky");
      } else {
        header.classList.remove("sticky");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header_section">
      <div className="navbar">
        <ul className="navbar-menu">
          <li>
            <a href="#tabs" onClick={() => setMenu("about-thrive")} className={menu === "about-thrive" ? "active" : ""}> ABOUT THRIVE </a>
          </li>

          <li>
            <a href="#zones" onClick={() => setMenu("wellness-zones")} className={menu === "wellness-zones" ? "active" : ""}> WELLNESS ZONES </a>
          </li>

          <li>
            <a href="#services" onClick={() => setMenu("services")} className={menu === "services" ? "active" : ""}> SERVICES </a>
          </li>

          <li>
            <a href="#footer" onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}> CONTACT US </a>
          </li>

          <li>
            <a href="https://www.instagram.com/dlfthrive/?igsh=YTF0MjM3Z2ZrNmsy#" onClick={() => setMenu("Social-community")} className={menu === "Social-community" ? "active" : ""}> SOCIAL COMMUNITY </a>
          </li>

          <li className="menu-item">
            <a id="fb">FOR BUSINESSES</a>
            <div className="business">
              <ul>
                <li><Link to="/gurugram">Gurugram</Link></li>
                <li><Link to="/chennai">Chennai</Link></li>
              </ul>
            </div>
          </li>

          <li>
            <a href='/club' onClick={() => setMenu("club4")} className={menu === "club4" ? "active" : ""}> CLUB 4 </a>
          </li>
        </ul>
      </div>

      <div className="logo">
        <Link to="/"><img src={logo} alt="dlf logo" /></Link>
      </div>
    </header>
  );
}

export default Navbar;
