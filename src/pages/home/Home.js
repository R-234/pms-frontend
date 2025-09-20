import React, {useEffect} from 'react'
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding} from '@fortawesome/free-solid-svg-icons';


import '../../styles/Home.css'
import GlassComponent from './components/GlassComponent';
import Services from './components/Services';
import TrustPartner from './components/TrustPartner'

import carousel1 from '../../assets/images/carousel1.jpg'
import carousel2 from '../../assets/images/carousel2.jpg'
import carousel3 from '../../assets/images/carousel3.jpg'
import carousel4 from '../../assets/images/carousel4.jpg'
import carousel5 from '../../assets/images/carousel5.jpg'

import workSample1 from '../../assets/images/workSample1.jpg'
import workSample2 from '../../assets/images/workSample2.jpg'
import workSample3 from '../../assets/images/workSample3.jpg'



export default function Home() {
  useEffect(() => {
    const carousel = document.querySelector('.carousel');
    const list = document.querySelector('.carousel .list');
    const thumbnail = document.querySelector('.carousel .thumbnail');
    const prev = document.getElementById('prev');
    const next = document.getElementById('next');

    let timeRunning = 3000;
    let timeAutoNext = 7000;
    let runTimeOut;
    let runAutoRun = setTimeout(() => {
      next.click();
    }, timeAutoNext);

    const showSlider = (type) => {
      let items = list.querySelectorAll('.item');
      let thumbs = thumbnail.querySelectorAll('.item');

      if (type === 'next') {
        list.appendChild(items[0]);
        thumbnail.appendChild(thumbs[0]);
        carousel.classList.add('next');
      } else {
        list.prepend(items[items.length - 1]);
        thumbnail.prepend(thumbs[thumbs.length - 1]);
        carousel.classList.add('prev');
      }

      clearTimeout(runTimeOut);
      runTimeOut = setTimeout(() => {
        carousel.classList.remove('next');
        carousel.classList.remove('prev');
      }, timeRunning);

      clearTimeout(runAutoRun);
      runAutoRun = setTimeout(() => {
        next.click();
      }, timeAutoNext);
    };

    next.onclick = () => showSlider('next');
    prev.onclick = () => showSlider('prev');

    return () => {
      clearTimeout(runAutoRun);
      clearTimeout(runTimeOut);
    };
  }, []);

  useEffect(() => {
      AOS.init({
        duration: 1000, // animation duration in ms
        once: true,     // animate only once when scrolled into view
      });
    }, []);
 
  return (
        <>
          <div className="carousel">
            <div className="list">
                <div className="item">
                <img style={{
    backgroundColor: '#f0f0f0', // jab tak image load nahi hoti
  }} className='zoom-out' src={carousel4} alt=""/>
                    <div className="content">
                        <div className="author">SWIFTBOARD</div>
                        <div className="title">WELCOME TO</div>
                        <div className="topic">SURYA GROUP</div>
                        <div className="des">At Surya Group, we provide clear and accurate construction estimates with a personal touch. Using the latest tools and technology, we make your project planning and budgeting easy and precise. Let us help you bring your vision to life with reliable and innovative solutions.</div>
                        <div className="buttons">
                            {/* <button>ABOUT US</button> */}
                            <Link  to="/about">ABOUT US</Link>
                            <a className = "meeting-btn" href = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3qbLnMjn4KgcVjoZHNhlHnYs2QqLJ5GH6Vg35YbPfpiS3aV1tt_C58uqHZMNmjxF7LKzSuq1pG?gv=true" target='__blank'>
                              <span></span>
                              <span></span>
                              <span></span>
                              <span></span>SCHEDULE A MEETING
                            </a>
                        </div>
                    </div>
                </div>

                <div className="item">
                    <img style={{
    backgroundColor: '#f0f0f0', // jab tak image load nahi hoti
  }} src={carousel2} alt=""/>
                    <div className="content">
                        <div style={{letterSpacing: '4px'}} className="author">Your project, our promise.</div>
                        <div className="title">BRIGING PRECISION TO YOUR</div>
                        <div className="topic">PROJECTS</div>
                        <div className="des">Accurate Construction Estimates | On-Time Budgeting Solutions.</div>

                        <div className="buttons">
                            <Link  to="#!">SEE PORTFOLIO</Link>
                            <a className = "meeting-btn" href = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3qbLnMjn4KgcVjoZHNhlHnYs2QqLJ5GH6Vg35YbPfpiS3aV1tt_C58uqHZMNmjxF7LKzSuq1pG?gv=true" >
                              <span></span>
                              <span></span>
                              <span></span>
                              <span></span>SCHEDULE A MEETING
                            </a>
                        </div>
                    </div>
                </div>

                <div className="item">
                    <img style={{
    backgroundColor: '#f0f0f0', // jab tak image load nahi hoti
  }} src={carousel1} alt=""/>
                    <div className="content">
                        <div className="author">ACCURACY</div>
                        <div className="title">FROM CONCEPT TO</div>
                        <div className="topic">COMPLETION</div>
                        <div className="des">Expert Estimating Services Tailored for Contractors
                        </div>
                        <div className="buttons">
                            <Link  to="/about">SEE MORE</Link>
                            <a className = "meeting-btn" href = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3qbLnMjn4KgcVjoZHNhlHnYs2QqLJ5GH6Vg35YbPfpiS3aV1tt_C58uqHZMNmjxF7LKzSuq1pG?gv=true" >
                              <span></span>
                              <span></span>
                              <span></span>
                              <span></span>SCHEDULE A MEETING
                            </a>
                        </div>
                    </div>
                </div>

                <div className="item">
                    <img style={{
    backgroundColor: '#f0f0f0', // jab tak image load nahi hoti
  }} src={carousel3} alt=""/>
                    <div className="content">
                        <div className="author">PROJECTS?</div>
                        <div className="title">SPEED MEETS</div>
                        <div className="topic">ACCURACY</div>
                        <div className="des">Efficient, Reliable Estimates to Keep Your Projects on Track.</div>

                        <div className="buttons">
                            <Link  to="/login">SEND BLUEPRINTS</Link>
                            <a className = "meeting-btn" href = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3qbLnMjn4KgcVjoZHNhlHnYs2QqLJ5GH6Vg35YbPfpiS3aV1tt_C58uqHZMNmjxF7LKzSuq1pG?gv=true" >
                              <span></span>
                              <span></span>
                              <span></span>
                              <span></span>SCHEDULE A MEETING
                            </a>
                        </div>
                    </div>
                </div>

                <div className="item">
                    <img style={{
    backgroundColor: '#f0f0f0', // jab tak image load nahi hoti
  }} src={carousel5} alt=""/>
                    <div className="content">
                        <div className="author">FAQ'S?</div>
                        <div className="title">TAILORED SOLUTIONS FOR EVERY</div>
                        <div className="topic">BUILD</div>
                        <div className="des">Customized Construction Estimations for Residential, Commercial, and Infrastructure Projects.</div>

                        <div className="buttons">
                            <Link  to="/faq">FAQ's</Link>
                            <a className = "meeting-btn" href = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3qbLnMjn4KgcVjoZHNhlHnYs2QqLJ5GH6Vg35YbPfpiS3aV1tt_C58uqHZMNmjxF7LKzSuq1pG?gv=true" >
                              <span></span>
                              <span></span>
                              <span></span>
                              <span></span>SCHEDULE A MEETING
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div data-aos="fade-left" className="thumbnail">
                <div className="item">
                    <img src={carousel2} alt=""/>
                    <div className="content">
                        <div className="title">ACCURACY</div>
                        <div className="des">Accurate work. On time. Every time.</div>
                    </div>
                </div>
                <div className="item">
                    <img src={carousel1} alt=""/>
                    <div className="content">
                        <div className="title">TRUST</div>
                        <div className="des">Your project, our promise.</div>
                    </div>
                </div>
                <div className="item">
                    <img src={carousel3}alt=""/>
                    <div className="content">
                        <div className="title">TIMELIESS</div>
                        <div className="des">We respect your time — accurate results, always on schedule.</div>
                    </div>
                </div>
                <div className="item">
                    <img src={carousel5} alt=""/>
                    <div className="content">
                        <div className="title">CLARITY</div>
                        <div className="des">Transparent estimates, no hidden surprises.</div>
                    </div>
                </div>
                <div className="item">
                    <img src={carousel4} alt=""/>
                    <div className="content">
                        <div className="title">Quality</div>
                        <div className="des">Not just what we do — it's who we are.</div>
                    </div>
                </div>
            </div>
            
            <div className="arrows">
              <button id="prev">&lt;</button>
              <button id="next">&gt;</button>
            </div>
            
            <div className="time"></div>
        </div>  


       
{/* <section id='section1'>
  <div id='work-sample'>
    <div className='work-heading'>
      <h2 className="sub-heading">Some Glimpses of Our Work</h2>
       <div className='subHeading-icon'><FontAwesomeIcon  icon={faBuilding} /></div>
      <br />
    </div>
    <div className='sample-work'>

      <div>
        <h3>PDF Markups</h3>
        <div>
          <img src={workSample1} alt="" />
        </div>
      </div>

      <div>
        <h3>PDF Markups</h3>
        <div>
          <img src={workSample2}alt="" />
        </div>
      </div>

      <div>
        <h3>PDF Markups</h3>
        <div>
          <img src={workSample3} alt="" />
        </div>
      </div>
     
    </div>
  </div>
</section> */}
      <GlassComponent />
      <TrustPartner />
      <Services />



 
      </>
  )
}
