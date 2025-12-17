import React from 'react'
import './Clubservices.css'
import Slider from "react-slick";
import dn2 from '../../assets/images/dn2.jpg'
import dn3 from '../../assets/images/dn3.jpg'
import dn4 from '../../assets/images/dn4.jpg'
import dn5 from '../../assets/images/dn5.jpg'
import dn6 from '../../assets/images/dn6.jpg'
import dn7 from '../../assets/images/dn7.jpg'

function Clubservices() {
    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    dots: false,
    arrows: true,
    centerMode: true,
    centerPadding: '40px',
    responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '40px',
        infinite: true, 
      }
    }
  ]
  };
  return (
    <div className='services_section_club' id='services'>
      <div className='services_container_club'>
        <div className='title_wrap_club'>
          <h4>Explore our  </h4>
          <h2> Dynamic Offerings<br/> <span>&amp;</span> packages</h2>
        </div>
        <Slider className='zones_slider_club' {...settings}>
            <div className='slide_items_club'>
              <img src={dn2} alt='' />
              <p>CARDIO SECTION</p>
            </div>
            <div className='slide_items_club'>
              <img src={dn3} alt='' />
              <p>GROUP EXERCISE STUDIO</p>
            </div>
            <div className='slide_items_club'>
              <img src={dn4} alt='' />
              <p>STRENGTH TRAINING</p>
            </div>
            <div className='slide_items_club'>
              <img src={dn5} alt='' />
              <p>FUNCTIONAL TRAINING</p>
            </div>
            <div className='slide_items_club'>
              <img src={dn6} alt='' />
              <p>FREE WEIGHTS</p>
            </div>
            <div className='slide_items_club'>
              <img src={dn7} alt='' />
              <p>WET AREA</p>
            </div>
          </Slider>
        </div>
    </div>
  )
}

export default Clubservices

