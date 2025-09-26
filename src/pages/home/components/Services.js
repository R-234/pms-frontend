import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBuilding, 
  faHammer, 
  faPaintRoller, 
  faHome, 
  faTrowel, 
  faBolt, 
  faDoorOpen, 
  faTools,
  faArrowRight,
  faRuler,
  faCalculator,
  faClipboardCheck
} from '@fortawesome/free-solid-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './services.css';

export default function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  const servicesData = [
    {
      id: 'lumber-est',
      title: 'Lumber Estimation',
      icon: faHammer,
      description: 'We provide a precise count of every piece of lumber needed, ensuring that your project is supplied with exactly the right amount.',
      link: '/services/lumber-estimation',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
    },
    {
      id: 'flooring-est',
      title: 'Flooring Estimation',
      icon: faHome,
      description: 'We offer precise material takeoff services for a variety of flooring types, ensuring seamless installation.',
      link: '/services/flooring-estimation',
      gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    },
    {
      id: 'painting-est',
      title: 'Painting Estimation',
      icon: faPaintRoller,
      description: 'Our painting takeoff services provide an exact calculation of all materials required for every surface.',
      link: '/services/painting-estimation',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    },
    {
      id: 'siding-est',
      title: 'Siding Estimation',
      icon: faTrowel,
      description: 'We meticulously analyze project blueprints to offer a comprehensive breakdown of siding materials required.',
      link: '/services/siding-estimation',
      gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    },
    {
      id: 'roofing-est',
      title: 'Roofing Estimation',
      icon: faBuilding,
      description: 'Our roofing takeoff services provide a thorough breakdown of all materials required for your project.',
      link: '/services/roofing-estimation',
      gradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
    },
    {
      id: 'mep-est',
      title: 'MEP Estimation',
      icon: faTools,
      description: 'Our MEP estimation services include a detailed breakdown for mechanical, electrical, and plumbing components.',
      link: '/services/mep-estimation',
      gradient: 'linear-gradient(135deg, #a6c0fe 0%, #f68084 100%)',
    },
    {
      id: 'electrical-est',
      title: 'Electrical Estimation',
      icon: faBolt,
      description: "We ensure your electrical projects are powered up with accuracy, efficiency, and precision.",
      link: '/services/electrical-estimation',
      gradient: 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
    },
    {
      id: 'hardware-est',
      title: 'Openings & Hardware',
      icon: faDoorOpen,
      description: 'We turn the complexity of openings and hardware estimation into a masterpiece of precision!',
      link: '/services/openings-&-hardware',
      gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    }
  ];

  return (
    <div className="services_container">
      {/* Enhanced animated background elements */}
      <div className="services_animated-bg">
        <div className="services_bg-circle services_bg-circle-1"></div>
        <div className="services_bg-circle services_bg-circle-2"></div>
        <div className="services_bg-circle services_bg-circle-3"></div>
        <div className="services_bg-circle services_bg-circle-4"></div>
        
        {/* Floating shapes */}
        <div className="services_bg-shape services_bg-shape-1"></div>
        <div className="services_bg-shape services_bg-shape-2"></div>
        <div className="services_bg-shape services_bg-shape-3"></div>
        
        {/* Estimation icons */}
        <div className="services_bg-icon services_bg-icon-1">
          <FontAwesomeIcon icon={faRuler} />
        </div>
        <div className="services_bg-icon services_bg-icon-2">
          <FontAwesomeIcon icon={faCalculator} />
        </div>
        <div className="services_bg-icon services_bg-icon-3">
          <FontAwesomeIcon icon={faClipboardCheck} />
        </div>
        
        {/* Pulse elements */}
        <div className="services_bg-pulse services_bg-pulse-1"></div>
        <div className="services_bg-pulse services_bg-pulse-2"></div>
        <div className="services_bg-pulse services_bg-pulse-3"></div>
      </div>
      
      <div className="services_heading" data-aos="fade-down">
        <h2 className="services_sub-heading">OUR <span className="services_accent">SERVICES</span></h2>
        <div className="services_icon-wrapper">
          <FontAwesomeIcon className="services_icon" icon={faBuilding} />
        </div>
        <p className="services_intro">Professional estimation services for all your construction needs</p>
      </div>
      
      <div className="services_grid">
        {servicesData.map((service, index) => {
          // Determine animation direction based on position
          let animationDirection;
          if (index % 3 === 0) animationDirection = 'fade-right';
          else if (index % 3 === 1) animationDirection = 'fade-up';
          else animationDirection = 'fade-left';
          
          return (
            <div 
              key={service.id}
              data-aos={animationDirection}
              data-aos-delay={(index % 3) * 100}
              className="services_card"
              id={service.id}
            >
              <div className="services_card-content">
                <div className="services_icon-container" style={{background: service.gradient}}>
                  <FontAwesomeIcon className="services_item-icon" icon={service.icon} />
                </div>
                <h3 className="services_title">{service.title}</h3>
                <p className="services_description">{service.description}</p>
                <Link className="services_button" to={service.link}>
                  Read More <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
              <div className="services_card-hover" style={{background: service.gradient}}></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}