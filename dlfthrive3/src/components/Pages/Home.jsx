import React from 'react';
import './Home.css';
import Header from '../../components/Header/Header';
import Form from '../Form/Form';
import Gallary from '../Gallary/Gallary';
import Hub from '../Hub/Hub';
import { Helmet } from 'react-helmet';
import logoes from '../../assets/dlf-strip-one.jpg';
import Tabs from '../TabSection/Tabs';
import Zones from '../Zones/Zones';
import Services from '../Services/Services';
import video from '../../assets/video/Les-Mills-1920X1080_1.mp4';
import poster from "/video/Les-Mills-1920X1080.jpg";

function Home() {
  return (
    <div>
      <Header />
      <Helmet>
        <title>DLF Thrive: Empowering Your Wellness Journey</title>
        <meta name='description' content='Experience the extraordinary at DLF Thrive, where wellness takes center stage. Unleash your wellness potential with our top-notch amenities and expert guidance.' />
        <meta property='og:title' content='DLF Thrive' />
        <meta property='og:description' content='Experience the extraordinary at DLF Thrive, where wellness takes center stage. Unleash your wellness potential with our top-notch amenities and expert guidance' />
        <meta property='og:site_name' content='DLF Thrive' />
        <meta property='og:url' content='https://dlfthrive.com/' />
        <meta property='og:description' content='' />
        <meta property='og:type' content='website' />
        <meta property='og:image' content='' />
        <meta name='twitter:card' content='summary' />
        <meta name='twitter:title' content='DLF Thrive' />
        <meta name='twitter:description' content='Experience the extraordinary at DLF Thrive, where wellness takes center stage. Unleash your wellness potential with our top-notch amenities and expert guidance.' />
        <meta name='twitter:image' content='' />
      </Helmet>

      <div className='video_banner_section'>
        <video className='banner_video' playsinline='playsinline' muted='muted' poster='video_new/forest_video.webp' preload='auto' autoplay='autoplay' loop='loop' data-setup='{"autoplay":"any"}'>
          <source src={video} type='video/mp4' />
        </video>

        <div className='join_us_btn'>
          <a href='#form'>JOIN NOW</a>
        </div>
      </div>

      <div class='wpb_wrapper'>
        <div class='wpb_raw_code wpb_content_element wpb_raw_html striprpts'>
          <div class='wpb_wrapper'>
            <div class='dlfstrips anmsmvs'>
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
      <Tabs />
      <Form />
      <Zones />
      <Gallary />
      <Services />
      <Hub />
    </div>
  );
}

export default Home;
