import React from 'react'
import './Gallary.css'
import a1 from '../../assets/images/a1.jpg';
import a2 from '../../assets/images/a2.jpg';
import a3 from '../../assets/images/a3.jpg';
import a4 from '../../assets/images/a4.jpg';
import a5 from '../../assets/images/a5.jpg';
import a6 from '../../assets/images/a6.jpg';

function Gallary() {
  return (
    <div className='gallery-section' id='gallery-section'>
      <h4>STATE OF THE</h4>
      <h2>Art <span>Equipment</span></h2>
      <p className='para'>Our wellness centre has world-renowned equipment sourced from Technogym and Torque.</p>
      <p>Renowned for their presence in the most exclusive celebrity gyms globally and Paris 2024 Olympic Village.</p>
        <div className="gallery_container">
        <div className="row">
          <div className="gallery-card">
            <img src={a1} alt={''} />
          </div>
     
      
          <div className="gallery-card">
            <img src={a2} alt={''} />
          </div>
     
       
          <div className="gallery-card">
            <img src={a3} alt={''} />
          </div>
    
       
          <div className="gallery-card">
            <img src={a4} alt={''} />
          </div>
      
       
          <div className="gallery-card">
            <img src={a5} alt={''} />
          </div>
      
        
          <div className="gallery-card">
            <img src={a6} alt={''} />
          </div>
       </div>
        
    </div>
    </div>
  )
}

export default Gallary
