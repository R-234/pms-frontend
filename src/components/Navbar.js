import  {useState, useEffect} from 'react';
import axios from "axios";
import AOS from 'aos';
import 'aos/dist/aos.css';

import '../styles/Navbar.css';
import '../styles/Mediaquerry.css';


import logo from "../assets/images/logo.png"
import { Link , useLocation, } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faAngleDown, faHouse, faArrowRightLong, faCircleUser, faUserGroup, faBlog, faEnvelope, faGears } from '@fortawesome/free-solid-svg-icons';



const Navbar = () => {

    const location = useLocation();
    const getActiveClass = (path) => (location.pathname === path ? 'active' : '');
        // State to control the visibility of the 'Go to Swiftboard' button
    const [showGoToSwiftboard, setShowGoToSwiftboard] = useState(false);
    const [isShowNavbar, setIsShowNavbar] = useState(false)
    

    const authenticate = async () => {
        try {
        // Make request to backend to check authentication status
        const response = await axios.get("https://api.suryagroup.us/protected", { withCredentials: true });
        
        if (response.data.success) {
            setShowGoToSwiftboard(true); // Show the anchor if authenticated
        } else {
            setShowGoToSwiftboard(false); // Hide the anchor if not authenticated
        }
        } catch (error) {
        console.error("Error fetching user:", error);
        setShowGoToSwiftboard(false); 
        }
    };
    

    const show_hide_navbar = () => {
        const navBar = document.querySelector('#dropdown-inner-item')
        navBar.style.display = 'block'
    }



    useEffect(() => {
        // Call the authenticate function when the component mounts
        authenticate();
    }, []);

    const toggleNavbar = () => {
        setIsShowNavbar(!isShowNavbar);
      };

const getUserIp = async () => {
      try {
        // Step 1: Get user's public IP
        const ipRes = await axios.get("https://api.ipify.org?format=json");
        const ip = ipRes.data.ip;

        const alreadySent = localStorage.getItem("visitSent");
  if (alreadySent) return;   
    

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        axios.post("https://api.suryagroup.us/api/visit", {
            userIp: ip,
            location: `${position.coords.latitude},${position.coords.longitude}`
        });
      },
      () => {
        axios.post("https://api.suryagroup.us/api/visit", {
            userIp: ip,
            location: "Blocked"
        });
      }
    );
  } else {
    axios.post("https://api.suryagroup.us/api/visit", {
        userIp: ip,
        location: "Not supported"
    });
  }
  localStorage.setItem("visitSent", "true");


      } catch (error) {
        console.error("Error tracking visit:", error);
      }
    };

useEffect(() => {
    getUserIp();
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animate only once when scrolled into view
    });
  
}, []);

const isMobile = window.innerWidth < 678; // Or use state + useEffect



  return (
        <header className='mainHeader'>
            <nav role="navigation"  aria-label="Main Navigation" >

                <div id='navbar-top'>
                    <a href='/'><img src={logo} alt="Surya Group" /></a>
                    {/* <button onClick={openLeftNavbar} id='left-navbar'><FontAwesomeIcon  icon={faBars} /></button> */}

                   

                    <div role="button" aria-label="Toggle navigation menu" className={`menu-icon ${isShowNavbar? 'close' : 'open'}`} onClick={toggleNavbar}>
                        <div className="hamburger-bar"></div>
                        <div className="hamburger-bar"></div>
                        <div className="hamburger-bar"></div>
                    </div>
                   
                </div>
                <div id='top-bar'>
                    
                    <div data-aos = "fade-left" > <a className='link-btn' href='mailto:email@example.com'>Info@suryagroup.us</a></div>
                    <div data-aos = "fade-left" ><a className='link-btn' href="tel:+18163369313">+18163369313</a></div>
                    <div data-aos = "fade-right" className='nav-icon'>
                        <a href="https://www.linkedin.com/company/suryagroupestimation" aria-label="Visit our LinkedIn profile"><FontAwesomeIcon id='linkedn-hidden' icon={faLinkedin} beatFade size='1x'/>
                        
                        </a>
                    </div>
                    
                </div>
                

                <div{...(!isMobile ? { 'data-aos': 'fade-down' } : {})}  className={`header-box ${isShowNavbar? 'openHeader': 'closeHeader'}`}>
                    
                    <ul className={`nav-ele `}>
                    {/* <div className='left-nav-heading'>
                        <button onClick={closeLeftNavbar} className='close-nav-btn'><FontAwesomeIcon icon={faXmark} /></button> 
                    </div> */}
                        <li><Link className={`nav-link link-btn ${getActiveClass('/')}`} to="/"><FontAwesomeIcon className='nav-icon-phone' title='Home page of surya group ' icon={faHouse} />Home </Link></li>
                        <li><Link className={`nav-link link-btn ${getActiveClass('/about')}`} to="/about"> <FontAwesomeIcon className='nav-icon-phone' icon={faUserGroup}  />About</Link></li>
                        <li  id='drop-access'><div className='link-btn service-menu' >Services <FontAwesomeIcon icon={faAngleDown} /> </div>
                            <div id='visiblity' className='dropdown-bar nav-link'><ul>
                                <li className='dropdown-btn'><Link className={`link-btn nav-subheading ${getActiveClass('/general-contractor')} `} to="/general-contractor"> <FontAwesomeIcon className='nav-icon-phone' icon={faGears} />General Contractor</Link></li>
                                <li id='drop-access-inner' className='dropdown-btn'><Link className='link-btn ' onClick={show_hide_navbar} to="#"> <FontAwesomeIcon className='nav-icon-phone' icon={faGears} /> Sub-Contractor <FontAwesomeIcon icon={faAngleDown} /> </Link>
                                    <div className='dropdown-inner' id='dropdown-inner-item' >
                                        <div >
                                        <div className='left-drop'>
                                                <div>
                                                    <h6>Finishes</h6>  
                                                    <div>
                                                        <Link className={`link-btn ${getActiveClass('/services/flooring-estimation')} `} to = "/services/flooring-estimation">Flooring Estimation</Link>
                                                        <Link className={`link-btn ${getActiveClass('/services/drywall-estimation')} `} to = "/services/drywall-estimation">Drywall Estimation</Link>
                                                        <Link className={`link-btn ${getActiveClass('/services/painting-estimation')} `} to = "/services/painting-estimation">Painting Estimation</Link>
                                                        <Link className={`link-btn ${getActiveClass('/services/siding-estimation')} `} to = "/services/siding-estimation">Siding Estimation</Link>
                                                    </div>                                      
                                                </div>
                                            </div>

                                            <div>
                                                <div className='middle-drop'>
                                                    <h6>Structural & Envelope</h6>                                        
                                                    <div>
                                                            <Link className={`link-btn ${getActiveClass('/services/lumber-estimation')} `} to = "/services/lumber-estimation">Lumber Estimation</Link>
                                                            <Link className={`link-btn ${getActiveClass('/services/concrete-estimation')} `} to = "/services/concrete-estimation">Concrete Estimation</Link>
                                                            <Link className={`link-btn ${getActiveClass('/services/masonry-estimation')} `} to = "/services/masonry-estimation">Masonry Estimation</Link>
                                                            <Link className={`link-btn ${getActiveClass('/services/roofing-estimation')} `} to = "/services/roofing-estimation">Roofing Estimation</Link>
                                                            <Link className={`link-btn ${getActiveClass('/services/insulation-&-moisture-protection')} `} to = "/services/insulation-&-moisture-protection">Insulation & Moisture Protection</Link>
                                                            <Link className={`link-btn ${getActiveClass('/services/demolition-estimation')} `} to = "/services/demolition-estimation">Demolition Estimation</Link>
                                                        </div>
                                                </div>
                                            </div>
                                            
                                            <div className='right-drop'>
                                                <div>
                                                    <h6>Mechanical, Electrical & Specialty</h6> 
                                                    <div>
                                                        <Link className={`link-btn ${getActiveClass('/services/electrical-estimation')} `} to = "/services/electrical-estimation">Electrical Estimation</Link>
                                                        <Link className={`link-btn ${getActiveClass('/services/mep-estimation')} `} to = "/services/mep-estimation">MEP Estimation</Link>
                                                        <Link className={`link-btn ${getActiveClass('/services/openings-&-hardware')} `} to = "/services/openings-&-hardware">Openings & Hardware</Link>
                                                    </div>                                       
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                </ul></div>
                        </li>
                        <div id='logo'><a href="/" ><img src={logo}  alt="Surya Group Logo"/></a></div>
                        <li><Link className={`nav-link link-btn ${getActiveClass('/blog')}`} to="/blog"> <FontAwesomeIcon className='nav-icon-phone' icon={faBlog} />Blog</Link></li>
                        <li><Link className={`nav-link link-btn ${getActiveClass('/faq')}`} to="/faq">FAQs</Link></li>                
                        <li><Link className={`nav-link link-btn ${getActiveClass('/contact-us')}`} to="/contact-us"><FontAwesomeIcon className='nav-icon-phone' icon={faEnvelope} />Contact Us</Link></li>
                      
                        
                        {showGoToSwiftboard ? (
                            <li className='animated-button'><a className="nav-link link-btn" href="https://swiftboard.suryagroup.us">Go to Swiftboard <FontAwesomeIcon icon={faArrowRightLong} bounce /> </a></li>
                        ):(
                            <li className='animated-button'><a style={{display:"flex",alignItems:'center', gap:'10px'}} className="nav-link link-btn" href="/login"><FontAwesomeIcon  icon={faCircleUser} /> <span> Login Portal</span></a></li>
                        )}      
                    </ul>                     
                </div>

            </nav>
        </header>
    )
}


export default Navbar;




