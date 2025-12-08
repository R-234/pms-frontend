import { useState, useEffect } from 'react';
import axios from "axios";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faAngleDown, faHouse, faArrowRightLong, faUserGroup, faBlog, faEnvelope, faGears, faXmark, faBars } from '@fortawesome/free-solid-svg-icons';

import '../styles/Navbar.css';
import '../styles/Mediaquerry.css';
import logo from "../assets/images/logo.png";

const Navbar = () => {
    const location = useLocation();
    const getActiveClass = (path) => (location.pathname === path ? 'active' : '');
    
    const [showGoToSwiftboard, setShowGoToSwiftboard] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const [isSubContractorOpen, setIsSubContractorOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const authenticate = async () => {
        try {
            const response = await axios.get("https://api.suryagroup.us/v1/user/protected", { withCredentials: true });
            setShowGoToSwiftboard(response.data.status);
        } catch (error) {
            console.error("Error fetching user:", error);
            setShowGoToSwiftboard(false);
        }
    };

    useEffect(() => {
        authenticate();
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        
        return () => {
            window.removeEventListener('resize', checkScreenSize);
        };
    }, []);

    const checkScreenSize = () => {
        setIsMobile(window.innerWidth < 768);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
        setIsSubContractorOpen(false);
    };

    const toggleServices = () => {
        setIsServicesOpen(!isServicesOpen);
        if (!isServicesOpen) {
            setIsSubContractorOpen(false);
        }
    };

    const toggleSubContractor = () => {
        setIsSubContractorOpen(!isSubContractorOpen);
    };

    const handleLinkClick = () => {
        if (isMobile) {
            closeMobileMenu();
        }
    };

    // Mobile menu variants for Framer Motion
    const mobileMenuVariants = {
        closed: {
            x: "100%",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 40
            }
        },
        open: {
            x: 0,
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 40
            }
        }
    };

    const menuItemVariants = {
        closed: { opacity: 0, x: 20 },
        open: { opacity: 1, x: 0 }
    };

    const dropdownVariants = {
        closed: { 
            height: 0,
            opacity: 0,
            transition: {
                duration: 0.3
            }
        },
        open: { 
            height: "auto",
            opacity: 1,
            transition: {
                duration: 0.3
            }
        }
    };

    return (
        <header className='mainHeader'>
            <nav role="navigation" aria-label="Main Navigation">
                {/* Top Bar - Only for Desktop */}
                {!isMobile && (
                    <motion.div 
                        id='top-bar'
                        initial={{ y: -50 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div 
                            data-aos="fade-left"
                            whileHover={{ scale: 1.05 }}
                        >
                            <a className='link-btn' href='mailto:Info@suryagroup.us'>Info@suryagroup.us</a>
                        </motion.div>
                        <motion.div 
                            data-aos="fade-left"
                            whileHover={{ scale: 1.05 }}
                        >
                            <a className='link-btn' href="tel:+18163369313">+18163369313</a>
                        </motion.div>
                        <motion.div 
                            data-aos="fade-right" 
                            className='nav-icon'
                            whileHover={{ scale: 1.2, rotate: 5 }}
                        >
                            <a href="https://www.linkedin.com/company/suryagroupestimation" 
                               aria-label="Visit our LinkedIn profile">
                                <FontAwesomeIcon id='linkedn-hidden' icon={faLinkedin} beatFade size='1x'/>
                            </a>
                        </motion.div>
                    </motion.div>
                )}

                {/* Main Navigation */}
                <motion.div 
                    className="nav-main"
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <div className="nav-container">
                        {/* Logo */}
                        <motion.div 
                            className="logo-container"
                            whileHover={{ scale: 1.05 }}
                        >
                            <Link to="/">
                                <img src={logo} alt="Surya Group" className="logo" />
                            </Link>
                        </motion.div>

                        {/* Desktop Navigation */}
                        {!isMobile && (
                            <motion.div 
                                className="desktop-nav"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <ul className="nav-menu">
                                    <motion.li 
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Link 
                                            className={`nav-link ${getActiveClass('/')}`} 
                                            to="/"
                                        >
                                            <FontAwesomeIcon icon={faHouse} />
                                            <span>Home</span>
                                        </Link>
                                    </motion.li>

                                    <motion.li 
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Link 
                                            className={`nav-link ${getActiveClass('/about')}`} 
                                            to="/about"
                                        >
                                            <FontAwesomeIcon icon={faUserGroup} />
                                            <span>About</span>
                                        </Link>
                                    </motion.li>

                                    {/* Services Dropdown */}
                                    <motion.li 
                                        className="nav-dropdown"
                                        onHoverStart={() => setIsServicesOpen(true)}
                                        onHoverEnd={() => setIsServicesOpen(false)}
                                    >
                                        <div className="dropdown-trigger">
                                            <span>Services</span>
                                            <motion.div
                                                animate={{ rotate: isServicesOpen ? 180 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <FontAwesomeIcon icon={faAngleDown} />
                                            </motion.div>
                                        </div>
                                        
                                        <AnimatePresence>
                                            {isServicesOpen && (
                                                <motion.div 
                                                    className="dropdown-menu"
                                                    initial="closed"
                                                    animate="open"
                                                    exit="closed"
                                                    variants={dropdownVariants}
                                                >
                                                    <div className="dropdown-grid">
                                                        <div className="dropdown-column">
                                                            <h6>Finishes</h6>
                                                            <Link to="/services/flooring-estimation">Flooring Estimation</Link>
                                                            <Link to="/services/drywall-estimation">Drywall Estimation</Link>
                                                            <Link to="/services/painting-estimation">Painting Estimation</Link>
                                                            <Link to="/services/siding-estimation">Siding Estimation</Link>
                                                        </div>
                                                        
                                                        <div className="dropdown-column">
                                                            <h6>Structural & Envelope</h6>
                                                            <Link to="/services/lumber-estimation">Lumber Estimation</Link>
                                                            <Link to="/services/concrete-estimation">Concrete Estimation</Link>
                                                            <Link to="/services/masonry-estimation">Masonry Estimation</Link>
                                                            <Link to="/services/roofing-estimation">Roofing Estimation</Link>
                                                            <Link to="/services/insulation-&-moisture-protection">Insulation & Moisture Protection</Link>
                                                            <Link to="/services/demolition-estimation">Demolition Estimation</Link>
                                                        </div>
                                                        
                                                        <div className="dropdown-column">
                                                            <h6>Mechanical, Electrical & Specialty</h6>
                                                            <Link to="/services/electrical-estimation">Electrical Estimation</Link>
                                                            <Link to="/services/mep-estimation">MEP Estimation</Link>
                                                            <Link to="/services/openings-&-hardware">Openings & Hardware</Link>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.li>

                                    <motion.li 
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Link 
                                            className={`nav-link ${getActiveClass('/blog')}`} 
                                            to="/blog"
                                        >
                                            <FontAwesomeIcon icon={faBlog} />
                                            <span>Blog</span>
                                        </Link>
                                    </motion.li>

                                    <motion.li 
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Link 
                                            className={`nav-link ${getActiveClass('/faq')}`} 
                                            to="/faq"
                                        >
                                            <span>FAQs</span>
                                        </Link>
                                    </motion.li>

                                    <motion.li 
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Link 
                                            className={`nav-link ${getActiveClass('/contact-us')}`} 
                                            to="/contact-us"
                                        >
                                            <FontAwesomeIcon icon={faEnvelope} />
                                            <span>Contact</span>
                                        </Link>
                                    </motion.li>

                                    {/* Action Button */}
                                    {showGoToSwiftboard ? (
                                        <motion.li 
                                            className="action-button"
                                            whileHover={{ 
                                                scale: 1.1,
                                                boxShadow: "0px 5px 15px rgba(0, 123, 255, 0.4)"
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <a 
                                                href="https://swiftboard.suryagroup.us"
                                                className="swiftboard-btn"
                                            >
                                                <span>Go to Swiftboard</span>
                                                <motion.div
                                                    animate={{ x: [0, 5, 0] }}
                                                    transition={{ repeat: Infinity, duration: 1 }}
                                                >
                                                    <FontAwesomeIcon icon={faArrowRightLong} />
                                                </motion.div>
                                            </a>
                                        </motion.li>
                                    ) : (
                                        <motion.li 
                                            className="action-button"
                                            whileHover={{ 
                                                scale: 1.1,
                                                boxShadow: "0px 5px 15px rgba(40, 167, 69, 0.4)"
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <Link 
                                                to="/login"
                                                className="upload-btn"
                                            >
                                                <span>Upload Plan</span>
                                            </Link>
                                        </motion.li>
                                    )}
                                </ul>
                            </motion.div>
                        )}

                        {/* Mobile Menu Button */}
                        {isMobile && (
                            <motion.button 
                                className="mobile-menu-btn"
                                onClick={toggleMobileMenu}
                                aria-label="Toggle navigation menu"
                                whileTap={{ scale: 0.9 }}
                            >
                                <FontAwesomeIcon icon={isMobileMenuOpen ? faXmark : faBars} />
                            </motion.button>
                        )}
                    </div>
                </motion.div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobile && isMobileMenuOpen && (
                        <motion.div 
                            className="mobile-menu-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMobileMenu}
                        >
                            <motion.div 
                                className="mobile-menu-content"
                                variants={mobileMenuVariants}
                                initial="closed"
                                animate="open"
                                exit="closed"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="mobile-menu-header">
                                    <img src={logo} alt="Surya Group" />
                                    <button 
                                        className="close-menu-btn"
                                        onClick={closeMobileMenu}
                                    >
                                        <FontAwesomeIcon icon={faXmark} />
                                    </button>
                                </div>

                                <div className="mobile-menu-items">
                                    {[
                                        { to: "/", icon: faHouse, text: "Home" },
                                        { to: "/about", icon: faUserGroup, text: "About" },
                                        { to: "/blog", icon: faBlog, text: "Blog" },
                                        { to: "/faq", icon: null, text: "FAQs" },
                                        { to: "/contact-us", icon: faEnvelope, text: "Contact" },
                                    ].map((item, index) => (
                                        <motion.div
                                            key={item.text}
                                            variants={menuItemVariants}
                                            initial="closed"
                                            animate="open"
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link 
                                                to={item.to}
                                                className={`mobile-menu-link ${getActiveClass(item.to)}`}
                                                onClick={handleLinkClick}
                                            >
                                                {item.icon && <FontAwesomeIcon icon={item.icon} />}
                                                <span>{item.text}</span>
                                            </Link>
                                        </motion.div>
                                    ))}

                                    {/* Mobile Services Dropdown */}
                                    <motion.div 
                                        className="mobile-dropdown"
                                        variants={menuItemVariants}
                                        initial="closed"
                                        animate="open"
                                        transition={{ delay: 0.5 }}
                                    >
                                        <button 
                                            className="mobile-dropdown-btn"
                                            onClick={toggleServices}
                                        >
                                            <FontAwesomeIcon icon={faGears} />
                                            <span>Services</span>
                                            <motion.div
                                                animate={{ rotate: isServicesOpen ? 180 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <FontAwesomeIcon icon={faAngleDown} />
                                            </motion.div>
                                        </button>

                                        <AnimatePresence>
                                            {isServicesOpen && (
                                                <motion.div 
                                                    className="mobile-dropdown-content"
                                                    variants={dropdownVariants}
                                                    initial="closed"
                                                    animate="open"
                                                    exit="closed"
                                                >
                                                    <button 
                                                        className="mobile-sub-dropdown-btn"
                                                        onClick={toggleSubContractor}
                                                    >
                                                        <span>Sub-Contractor</span>
                                                        <motion.div
                                                            animate={{ rotate: isSubContractorOpen ? 180 : 0 }}
                                                            transition={{ duration: 0.3 }}
                                                        >
                                                            <FontAwesomeIcon icon={faAngleDown} />
                                                        </motion.div>
                                                    </button>

                                                    <AnimatePresence>
                                                        {isSubContractorOpen && (
                                                            <motion.div 
                                                                className="mobile-sub-dropdown-content"
                                                                variants={dropdownVariants}
                                                                initial="closed"
                                                                animate="open"
                                                                exit="closed"
                                                            >
                                                                <h6>Finishes</h6>
                                                                <Link to="/services/flooring-estimation">Flooring Estimation</Link>
                                                                <Link to="/services/drywall-estimation">Drywall Estimation</Link>
                                                                <Link to="/services/painting-estimation">Painting Estimation</Link>
                                                                <Link to="/services/siding-estimation">Siding Estimation</Link>

                                                                <h6>Structural & Envelope</h6>
                                                                <Link to="/services/lumber-estimation">Lumber Estimation</Link>
                                                                <Link to="/services/concrete-estimation">Concrete Estimation</Link>
                                                                <Link to="/services/masonry-estimation">Masonry Estimation</Link>
                                                                <Link to="/services/roofing-estimation">Roofing Estimation</Link>
                                                                <Link to="/services/insulation-&-moisture-protection">Insulation & Moisture Protection</Link>
                                                                <Link to="/services/demolition-estimation">Demolition Estimation</Link>

                                                                <h6>Mechanical, Electrical & Specialty</h6>
                                                                <Link to="/services/electrical-estimation">Electrical Estimation</Link>
                                                                <Link to="/services/mep-estimation">MEP Estimation</Link>
                                                                <Link to="/services/openings-&-hardware">Openings & Hardware</Link>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>

                                    {/* Mobile Action Buttons */}
                                    <motion.div 
                                        className="mobile-action-buttons"
                                        variants={menuItemVariants}
                                        initial="closed"
                                        animate="open"
                                        transition={{ delay: 0.6 }}
                                    >
                                        {showGoToSwiftboard ? (
                                            <motion.a
                                                href="https://swiftboard.suryagroup.us"
                                                className="mobile-swiftboard-btn"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={handleLinkClick}
                                            >
                                                <span>Go to Swiftboard</span>
                                                <FontAwesomeIcon icon={faArrowRightLong} />
                                            </motion.a>
                                        ) : (
                                            <motion.div
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Link 
                                                    to="/login"
                                                    className="mobile-upload-btn"
                                                    onClick={handleLinkClick}
                                                >
                                                    Upload Plan
                                                </Link>
                                            </motion.div>
                                        )}
                                    </motion.div>

                                    {/* Mobile Contact Info */}
                                    <motion.div 
                                        className="mobile-contact-info"
                                        variants={menuItemVariants}
                                        initial="closed"
                                        animate="open"
                                        transition={{ delay: 0.7 }}
                                    >
                                        <a href="mailto:Info@suryagroup.us">
                                            <FontAwesomeIcon icon={faEnvelope} />
                                            Info@suryagroup.us
                                        </a>
                                        <a href="tel:+18163369313">
                                            <FontAwesomeIcon icon={faUserGroup} />
                                            +18163369313
                                        </a>
                                        <a href="https://www.linkedin.com/company/suryagroupestimation">
                                            <FontAwesomeIcon icon={faLinkedin} />
                                            LinkedIn
                                        </a>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
};

export default Navbar;