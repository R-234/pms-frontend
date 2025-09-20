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
  faArrowRight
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
    },
    {
      id: 'flooring-est',
      title: 'Flooring Estimation',
      icon: faHome,
      description: 'We offer precise material takeoff services for a variety of flooring types, ensuring seamless installation.',
      link: '/services/flooring-estimation',
    },
    {
      id: 'painting-est',
      title: 'Painting Estimation',
      icon: faPaintRoller,
      description: 'Our painting takeoff services provide an exact calculation of all materials required for every surface.',
      link: '/services/painting-estimation',
    },
    {
      id: 'siding-est',
      title: 'Siding Estimation',
      icon: faTrowel,
      description: 'We meticulously analyze project blueprints to offer a comprehensive breakdown of siding materials required.',
      link: '/services/siding-estimation',
    },
    {
      id: 'roofing-est',
      title: 'Roofing Estimation',
      icon: faBuilding,
      description: 'Our roofing takeoff services provide a thorough breakdown of all materials required for your project.',
      link: '/services/roofing-estimation',
    },
    {
      id: 'mep-est',
      title: 'MEP Estimation',
      icon: faTools,
      description: 'Our MEP estimation services include a detailed breakdown for mechanical, electrical, and plumbing components.',
      link: '/services/mep-estimation',
    },
    {
      id: 'electrical-est',
      title: 'Electrical Estimation',
      icon: faBolt,
      description: "We ensure your electrical projects are powered up with accuracy, efficiency, and precision.",
      link: '/services/electrical-estimation',
    },
    {
      id: 'hardware-est',
      title: 'Openings & Hardware',
      icon: faDoorOpen,
      description: 'We turn the complexity of openings and hardware estimation into a masterpiece of precision!',
      link: '/services/openings-&-hardware',
    }
  ];

  return (
    <div className="services_container">
      {/* Advanced animated background elements */}
      <div className="services_animated-bg">
        <div className="services_bg-circle services_bg-circle-1"></div>
        <div className="services_bg-circle services_bg-circle-2"></div>
        <div className="services_bg-circle services_bg-circle-3"></div>
        <div className="services_bg-circle services_bg-circle-4"></div>
        
        {/* Moving lines */}
        <div className="services_bg-line services_bg-line-1"></div>
        <div className="services_bg-line services_bg-line-2"></div>
        <div className="services_bg-line services_bg-line-3"></div>
        <div className="services_bg-line services_bg-line-4"></div>
        
        {/* Dotted patterns */}
        <div className="services_bg-dots services_bg-dots-1"></div>
        <div className="services_bg-dots services_bg-dots-2"></div>
        
        {/* Estimation elements */}
        <div className="services_bg-element services_bg-element-1">ESTIMATION</div>
        <div className="services_bg-element services_bg-element-2">TAKEOFF</div>
        <div className="services_bg-element services_bg-element-3">MEASURE</div>
        <div className="services_bg-element services_bg-element-4">CALCULATE</div>
        <div className="services_bg-element services_bg-element-5">QUANTITY</div>
        <div className="services_bg-element services_bg-element-6">BLUEPRINT</div>
        
        {/* Grid pattern */}
        <div className="services_bg-grid"></div>
        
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
                <div className="services_icon-container">
                  <FontAwesomeIcon className="services_item-icon" icon={service.icon} />
                </div>
                <h3 className="services_title">{service.title}</h3>
                <p className="services_description">{service.description}</p>
                <Link className="services_button" to={service.link}>
                  Read More <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}