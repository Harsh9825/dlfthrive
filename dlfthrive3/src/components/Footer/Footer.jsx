import React from 'react'
import './Footer.css'
import app from '../../assets/app-store.svg'
import play from '../../assets/google-play.svg'
import insta from '../../assets/instagram.svg'
import phone from '../../assets/phone-volume-solid.svg'
import msg from '../../assets/envelope-solid.svg'

function Footer() {
  return (
    <div className='footer' id='footer'>

      <div className='top_ft'>
        <h2> <span>Ready to</span> Thrive? </h2>
      </div>
      <div className='bottom_ft'>
          <div className='readythrive-on'>
            <a href='#form' className='btn-footer'>PLAN A VISIT</a>
              <div class="rch-optns">
		<ul>
			<li>
			  <div class="sochnd">
				<img decoding="async" src={insta}/>
				<div class="icn-sts">
				<a href="https://www.instagram.com/dlfthrive/?hl=en" target="_blank" rel="noopener">DLFTHRIVE</a>
				</div>
			  </div>
			</li>
			
			<li>
			   <div class="sochnd">
				<img decoding="async" src={phone}/>
				<div class="icn-sts">
					 <a href="tel:+91 8448285864">Gurgaon - +91 84482 85864</a><br/>
					<a href="tel:+91 8448285860">Chennai - +91 84482 85860 </a>
				</div>
			  </div>
			</li>
			
			<li>
			   <div class="sochnd">
				<img decoding="async" src={msg}/>
				<div class="icn-sts">
					<a href="mailto:info@dlfthrive.com"> info@dlfthrive.com</a>
				</div>
			  </div>
			</li>
		</ul>
	</div>
          </div>
      </div>
      
      

    {/* <div className='footer-content'>

        <div className="footer-content-left">
              <img decoding="async" src={insta}></img>
                <a href='#'>DLFTHRIVE</a>
        </div>

         <div className="footer-content-center">
          <img decoding="async" src={phone}/>
          <a href="tel:+91 8448285864">Gurgaon - +91 84482 85864</a><br/>
					<a href="tel:+91 8448285860">Chennai - +91 84482 85860 </a>
        </div>


         <div className="footer-content-right">
          <img decoding="async" src={msg}/>
            <a href='mailto:info@dlfthrive.com'>info@dlfthrive.com</a>      
        </div>
     </div> */}
     
    <div className='app-dnldsopns '>
        <h6 className='hds'>DOWNLOAD THE APP NOW</h6>
        <ul>
            <li><a href="https://apps.apple.com/in/app/dlf-thrive/id6457265176" target="_blank">
				<img decoding="async" src={app} target="_blank"/>
				<p>Download on the
                    <br></br>
					<span>Apple Store</span></p>
			</a></li>
            <li>
                <a href="https://play.google.com/store/apps/details?id=com.dlf.thrive&amp;pcampaignid=web_share&amp;pli=1" target="_blank">
				<img decoding="async" src={play} target="_blank"/>
				<p>Download on the
                    <br></br>
					<span>Google Play</span></p>
			</a>
            </li>
        </ul>
    </div>
    <div class="sochnd">
				<div class="icn-sts">
				
				<a href="/policy">PRIVACY POLICY</a>
				</div>
                <div class="icn-sts">
				
				<a href="/terms">TERMS AND CONDITION</a>
				</div>
			  </div>
    </div>
  )
}

export default Footer
