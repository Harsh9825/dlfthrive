import React from 'react'
import './Services.css'
import Slider from "react-slick";
import dn2 from '../../assets/images/dn2.jpg'
import dn3 from '../../assets/images/dn3.jpg'
import dn4 from '../../assets/images/dn4.jpg'
import dn5 from '../../assets/images/dn5.jpg'
import dn6 from '../../assets/images/dn6.jpg'
import dn7 from '../../assets/images/dn7.jpg'

function Services() {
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
    <div className='services_section' id='services'>
      <div className='services_container'>
        <div className='title_wrap'>
          <h4>Explore our  </h4>
          <h2> Dynamic Offerings<br/> <span>&amp;</span> packages</h2>
        </div>
        <Slider className='zones_slider' {...settings}>
            <div className='slide_items'>
              <img src={dn2} alt='' />
              <p>SHOWER <br/> STEAM & <br/> VANITY</p>
            </div>
            <div className='slide_items'>
              <img src={dn3} alt='' />
              <p>WELLNESS <br/> WORKSHOPS</p>
            </div>
            <div className='slide_items'>
              <img src={dn4} alt='' />
              <p>SOCIAL <br/> EVENTS</p>
            </div>
            <div className='slide_items'>
              <img src={dn5} alt='' />
              <p>GROUP <br/> CLASSES </p>
            </div>
            <div className='slide_items'>
              <img src={dn6} alt='' />
              <p>NUTRITION <br/>COUNSELLING</p>
            </div>
            <div className='slide_items'>
              <img src={dn7} alt='' />
              <p>PERSONAL <br/> TRAINING</p>
            </div>
          </Slider>
        </div>
    </div>
  )
}

export default Services

