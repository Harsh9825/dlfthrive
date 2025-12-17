import React from 'react'
import './Club.css'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import banner from '../../assets/images/dlf-club4.png'

import logoes from '../../assets/dlf-strip-one.jpg'
import Dnew from '../../assets/images/D-new.png';
import Cnew from '../../assets/images/C-new.png';
import Enew from '../../assets/images/E-new1.png';
import Anew from '../../assets/images/A-new.png';
import Bnew from '../../assets/images/B-new.png';
import tenish from '../../assets/images/tenis-new.png';
import Clubservices from '../Clubservices/Clubservices';
import { useState } from 'react';

function Club() {
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');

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

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = { name, contact, email, location };

  try {
    const response = await fetch('http://localhost:5000/api/form/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      alert('Form submitted successfully!');
      console.log(data);
      // Optionally clear the form
      setName('');
      setContact('');
      setEmail('');
      setLocation('');
    } else {
      alert(`Error: ${data.error}`);
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    alert('Something went wrong. Please try again.');
  }
};



  return (
    <div>
      <div className='club4'>
        <div className="int_us_btn">
          <a href='#form'>LEAVE YOUR INTEREST</a>
        </div>
      </div>

   <div class='wpb_wrappers'>
           <div class='wpb_raw_code wpb_content_element wpb_raw_html striprpts'>
             <div class='wpb_wrappers'>
               <div class='dlfstrips anmsmvss'>
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
   
                 <img decoding='async' src={logoes} alt='DLF Thrive Strips' />
               </div>
             </div>
           </div>
         </div>
   
{/* <div className="tabs hvrtbs-dl section2">
<div id="tabs-content">
  <div id="tab1" className="tab-content">
    <img src={Dnew} />
  </div>
  <div id="tab2" className="tab-content">
    <img src="https://dlfthrive.com/wp-content/newimages/C-new.png" />
  </div>
  <div id="tab3" className="tab-content">
    <img src="https://dlfthrive.com/wp-content/newimages/tenis-new.png" />
  </div>
  <div id="tab4" className="tab-content">
    <img src="https://dlfthrive.com/wp-content/newimages/A-new.png" />
  </div>
  <div id="tab5" className="tab-content">
    <img src="https://dlfthrive.com/wp-content/newimages/E-new1.png" />
  </div>
  <div id="tab6" className="tab-content">
    <img src="https://dlfthrive.com/wp-content/newimages/B-new.png" />
  </div>
</div> 

<Slider className='zones_slider slider' {...settings}>
    <li className="item"><a href="#tab1"> </a><a>
        <h4>Strength &amp; Conditioning</h4>
        <p>Elevate every session with next-generation equipment. From precision cardio to versatile strength and
          functional zones, each space empowers consistent progress.</p>
      </a>
    </li>
    <li className="item">
      <a href="#tab2"> </a><a>
        <h4>Pilates Studio</h4>
        <p>Our dedicated Reformer Pilates studio is engineered for impact; building strength, stability, and mobility
          through mindful movement and sharp technique.</p>
      </a>
    </li>
    <li className="item"><a href="#tab3"> </a><a>
        <h4>Racquet Sports</h4>
        <p>Well-kept tennis and squash courts designed for both performance and passion. Whether you’re training with
          focus or playing for leisure, these courts set the stage for every level of play.</p>
      </a></li><li> <a href="#tab4"> </a><a>
      <h4>Swimming Pool</h4>
      <p>A pool crafted for both endurance and ease. Dive in for focused laps, unwind with a restorative swim, or
        simply enjoy the calm balance of water in motion.</p>
    </a>
    </li>
    <li className="item"><a href="#tab5"> </a><a>
        <h4>Community &amp; Culture</h4>
        <p>Wellness grows stronger together. From group classNamees to run clubs and workshops, THRIVE is where you’ll
          find your tribe, bring the energy, and rise together.</p>
      </a></li>
    <li className="item"><a href="#tab6"> </a><a>
        <h4>Wet Areas</h4>
        <p>Premium sauna, steam, and well-appointed locker rooms, designed to make relaxation as effortless as your
          workout is intense.</p>
      </a></li> 
</Slider> 

</div> */}

<div className="tabs hvrtbs-dl section2">
  <div id="tabs-content">
    <div id="tab1" className="tab-content">
      <img src={Dnew} alt="Strength & Conditioning" />
    </div>
    <div id="tab2" className="tab-content">
      <img src="https://dlfthrive.com/wp-content/newimages/C-new.png" alt="Pilates Studio" />
    </div>
    <div id="tab3" className="tab-content">
      <img src="https://dlfthrive.com/wp-content/newimages/tenis-new.png" alt="Racquet Sports" />
    </div>
    <div id="tab4" className="tab-content">
      <img src="https://dlfthrive.com/wp-content/newimages/A-new.png" alt="Swimming Pool" />
    </div>
    <div id="tab5" className="tab-content">
      <img src="https://dlfthrive.com/wp-content/newimages/E-new1.png" alt="Community & Culture" />
    </div>
    <div id="tab6" className="tab-content">
      <img src="https://dlfthrive.com/wp-content/newimages/B-new.png" alt="Wet Areas" />
    </div>
  </div>

  {/* Slider Section */}
  <Slider className="zones_slider slider" {...settings}>
    <div className="item">
      <a href="#tab1">
        <h4>Strength &amp; Conditioning</h4>
        <p>
          Elevate every session with next-generation equipment. From precision cardio to versatile strength
          and functional zones, each space empowers consistent progress.
        </p>
      </a>
    </div>

    <div className="item">
      <a href="#tab2">
        <h4>Pilates Studio</h4>
        <p>
          Our dedicated Reformer Pilates studio is engineered for impact — building strength, stability, and
          mobility through mindful movement and sharp technique.
        </p>
      </a>
    </div>

    <div className="item">
      <a href="#tab3">
        <h4>Racquet Sports</h4>
        <p>
          Well-kept tennis and squash courts designed for both performance and passion. Whether you’re training
          with focus or playing for leisure, these courts set the stage for every level of play.
        </p>
      </a>
    </div>

    <div className="item">
      <a href="#tab4">
        <h4>Swimming Pool</h4>
        <p>
          A pool crafted for both endurance and ease. Dive in for focused laps, unwind with a restorative swim,
          or simply enjoy the calm balance of water in motion.
        </p>
      </a>
    </div>

    <div className="item">
      <a href="#tab5">
        <h4>Community &amp; Culture</h4>
        <p>
          Wellness grows stronger together. From group classes to run clubs and workshops, THRIVE is where
          you’ll find your tribe, bring the energy, and rise together.
        </p>
      </a>
    </div>

    <div className="item">
      <a href="#tab6">
        <h4>Wet Areas</h4>
        <p>
          Premium sauna, steam, and well-appointed locker rooms, designed to make relaxation as effortless
          as your workout is intense.
        </p>
      </a>
    </div>
  </Slider>
</div>

<div className='club_form'>
  <div className="club_containt">
    <h4>Start Your Journey To</h4>
    <h2>Thriving</h2>
  </div>
  <form onSubmit={handleSubmit} className="club-form">
          <div className='club_row'>
           <div className='input_club'>
                <input type="text"  value={name}  onChange={(e) => setName(e.target.value)} placeholder='Name*' required />
           </div>
           <div className='input_club'>
      <input
        type="text"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder='Contact Number*'
        required
      />
           </div>
           <div className='input_club'>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Email*'
              required
            />
           </div>
           <div className='input_club'>
           <input
           type="text"
           value={location}
           onChange={(e) => setLocation(e.target.value)}
           placeholder='Location*'
           required
           />
           </div>

           <div className='club_btn'>
              <button type="submit">Start Today</button>
          </div>
        </div>
    </form>
</div>

 <div className="aboutus-container">
      <div className="stsheads">
        <h2>About Us</h2>
        <h4>Designed To Help You Thrive</h4>
        <p>
          Enter a space where wellness is designed around you. At <strong>THRIVE</strong> in
          Club 4, Gurugram, we go beyond just fitness — we create an environment
          where you can train with focus, connect with the community, and live
          with vitality.
          <br />
          <br />
          Set in the heart of the city, Club 4 offers a state-of-the-art gym,
          reformer pilates studio, tennis and squash courts, an outdoor pool,
          and curated group sessions that fuel both performance and personal
          growth. Here, every detail — from precision training equipment to
          recovery rituals — has been crafted to help you feel stronger, move
          better, and thrive every day.
        </p>
      </div>
    </div>

<Clubservices/>
<div className="lunching_club">
  <div className="lunching_banner">
    <img src={banner}/>
  </div>
  <ul id="tabss-nav2">

      <li className="active"><a href="#tabs6">
        <h4>DLF Club 4, Gurugram</h4>
        <p>DLF Thrive, Opp. Galleria Market, Phase 3</p></a>
        <div className="mbnoss">
            {/* <a href="tel:+917042429739">+91 7042429739</a> | <a href="tel:+917042608227">+91 7042608227</a> 
           <p className="tabs-nav_timings">Monday - Friday | 6:30 AM - 10:00 PM |</p>
            <p className="tabs-nav_timings">&nbsp;&nbsp; &nbsp; &nbsp; &nbsp;Saturday | 6:30 AM - 4:00 PM</p> */}
            <h4>Launching Soon</h4>
            <p><a href="https://g.co/kgs/SVJx5N9">Take me to Thrive</a></p>
        </div>
      </li>
      
      
    </ul>
</div>
            
    </div>
  )
}

export default Club
