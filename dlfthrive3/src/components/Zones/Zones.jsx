import React from 'react'
import './Zones.css' 
import Slider from "react-slick";
import cardio1 from '../../assets/images/cardio-1.jpg'
import cardio2 from '../../assets/images/cardio-2.jpg'
import cardio3 from '../../assets/images/cardio-3.jpg'
import cardio4 from '../../assets/images/cardio-4.jpg'
import cardio5 from '../../assets/images/cardio-5.jpg'
import cardio6 from '../../assets/images/cardio-6.jpg'
function Zones() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
  };
  return (
    <div className='welless_zone_section' id='zones'>
      <div className='welless_inside'>
        <div className='title_wrap'>
          <h4 className='title'>Wellness Zones <br /> <span> &amp; </span> Areas</h4>
        </div>

        <div className='zones_slider_wrap'>
          <Slider className='zones_slider' {...settings}>
            <div>
              <img src={cardio1} alt='' />
              <p>CARDIO SECTION</p>
            </div>
            <div>
              <img src={cardio2} alt='' />
              <p>GROUP EXERCISE STUDIO</p>
            </div>
            <div>
              <img src={cardio3} alt='' />
              <p>STRENGTH TRAINING</p>
            </div>
            <div>
              <img src={cardio4} alt='' />
              <p>FUNCTIONAL TRAINING</p>
            </div>
            <div>
              <img src={cardio5} alt='' />
              <p>FREE WEIGHTS</p>
            </div>
            <div>
              <img src={cardio6} alt='' />
              <p>WET AREA</p>
            </div>
          </Slider>
        </div>
      </div>
    </div>
  )
}

export default Zones
