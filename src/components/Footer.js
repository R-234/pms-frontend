import React from 'react'
import { Link } from 'react-router-dom'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faLinkedin, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons';
// import { faYoutube } from '@fortawesome/free-brands-svg-icons';
// import { faFacebook } from '@fortawesome/free-brands-svg-icons';


import '../styles/Footer.css';

export default function Footer() {
  return (
    <div>

      <footer>
        <div className='footer-box'>

          <div className="footer-item">
            <h3>About Us</h3>
            <p className='text-justify'>We are your Trusted Partner for Building Estimation and Modelling Services.
              At Surya Group, we specialize in providing comprehensive estimation and modelling services tailored to meet the needs of contractors, architects, engineers, property owners, builders, and service providers across the United States & other North American States
            </p>
            <p>This website has been thoughtfully developed and maintained by <a className='rmv-decoration' style={{ cursor: 'alias' }} target='_blank' rel='noreferrer' href="https://surajmehra.netlify.app/">Mr. Suraj Singh</a> as the Backend Developer, and Mr. Vivek Kumar Bhatt as the Frontend Developer.
            </p>
            <div className='dark-icon'>
              {/* <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faYoutube} beatFade size='2x'/></a> */}
              <a href="https://www.facebook.com/people/Surya-Group-Estimation/61574719572294/" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faFacebook} beatFade size='2x' /></a>
              <a href='https://www.instagram.com/suryagroup.us/' target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faInstagram} beatFade size='2x'/></a>
              <a href="https://www.linkedin.com/company/suryagroupestimation" target="_blank" aria-label="Visit our LinkedIn profile"><FontAwesomeIcon  icon={faLinkedin} beatFade size='2x' />  </a>



            </div>
          </div>

          <div className="footer-item">
            <h3>Support</h3>
            <div className='footer-inner-item'>
              <Link className='link-btn' to="/faq">FAQ</Link>
              <Link className='link-btn' to="/contact-us">Help</Link>
              <Link className='link-btn' to="/policy/#privacy_policy">Privacy Policy</Link>
              <Link className='link-btn' to="/policy/#terms_condition">Terms and Conditions</Link>
              <Link className='link-btn' to="/policy/#delivery_policy">Shipping and Delivery Policy</Link>
              <Link className='link-btn' to="/policy/#refund_policy">Cancellation and Refund Policy</Link>
              <Link className='link-btn' to="/contact-us">Contact</Link>
            </div>
          </div>

          <div className="footer-item">
            <h3>Quick Link</h3>
            <div className='footer-inner-item'>
              <Link className='link-btn' to="/about">About Us</Link>
              <Link className='link-btn' to="#!">Few Examples</Link>
              <Link className='link-btn' to="#!">How it work</Link>
            </div>
          </div>

          <div className="footer-item">
            <h3>Contact Us</h3>
            <div className='footer-inner-item'>
              <a className='link-btn' href='mailto:email@example.com'>Info@suryagroup.us</a>
              <a className='link-btn' href="tel:+18163369313">+1 816-336-9313</a>
            </div>
          </div>
        </div>
        <div id='copyright'>
          <p>© 2024 Surya Group. All rights reserved.</p>
        </div>

      </footer>

    </div>
  )
}
