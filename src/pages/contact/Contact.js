import React, { useState } from 'react';
import axios from 'axios';
import '../../styles/contact.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPhone, 
  faEnvelope, 
  faLocationDot, 
  faSpinner,
  faPaperPlane,
  faCompass,
  faMessage,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import contactUsLogo from './../../assets/images/contactUsLogo.png';

export default function Contact() {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {        
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await axios.post('https://api.suryagroup.us/contactUsForm', formData);
            if (response.data.success) {
                alert('Thank you ' + formData['name'] + '! Form submitted and we will contact you next 24 hours. Please check your email.');
                // Reset form data to clear the inputs
                setFormData({
                    name: '',
                    email: '',
                    message: '',
                });
            } else {
                alert('Your data is already in our system. We will contact you soon.');
                // Reset form data to clear the inputs
                setFormData({
                    name: '',
                    email: '',
                    message: '',
                });
            }
        } catch(error) {
            console.error('Error submitting form: ', error);
            alert('Something went wrong. Please try again later.');
        }
        setIsLoading(false);
    };

  return (
    <section className="contact_section">
      {/* Enhanced Animated background elements */}
      <div className="contact_animated-bg">
        <div className="contact_bg-circle contact_bg-circle-1"></div>
        <div className="contact_bg-circle contact_bg-circle-2"></div>
        <div className="contact_bg-circle contact_bg-circle-3"></div>
        <div className="contact_bg-dots contact_bg-dots-1"></div>
        <div className="contact_bg-dots contact_bg-dots-2"></div>
        
        {/* New animated elements */}
        <div className="contact_bg-ring contact_bg-ring-1"></div>
        <div className="contact_bg-ring contact_bg-ring-2"></div>
        <div className="contact_bg-pulse contact_bg-pulse-1"></div>
        <div className="contact_bg-pulse contact_bg-pulse-2"></div>
        
        {/* Floating icons */}
        <div className="contact_floating-icon contact_floating-icon-1">
          <FontAwesomeIcon icon={faMessage} />
        </div>
        <div className="contact_floating-icon contact_floating-icon-2">
          <FontAwesomeIcon icon={faCompass} />
        </div>
        <div className="contact_floating-icon contact_floating-icon-3">
          <FontAwesomeIcon icon={faUser} />
        </div>
      </div>
      
      <div className="contact_main-width">
        {/* Header Section with enhanced animation */}
        <div className="contact_header">
          <div className="contact_header-content">
            <h1 className="contact_title">
              <span className="contact_title-word contact_title-word-1">Get</span>
              <span className="contact_title-word contact_title-word-2">in</span>
              <span className="contact_title-word contact_title-word-3">
                <span className="contact_accent">Touch</span>
              </span>
            </h1>
            <p className="contact_subtitle">We'd love to hear from you! Reach out to us through any of the channels below.</p>
            <div className="contact_breadcrumb">
              <span>Home</span>
              <span className="contact_breadcrumb-divider">/</span>
              <span>Contact Us</span>
            </div>
          </div>
        </div>

        {/* Contact Cards with enhanced animations */}
        <div className="contact_cards">
          <div className="contact_card contact_card-1">
            <div className="contact_card-icon">
              <FontAwesomeIcon icon={faEnvelope} />
            </div>
            <div className="contact_card-orb contact_card-orb-1"></div>
            <div className="contact_card-orb contact_card-orb-2"></div>
            <h4>Email Us</h4>
            <a className="contact_link" href="mailto:Info@Estimation.us">Info@suryagroup.us</a>
          </div>
          
          <div className="contact_card contact_card-2">
            <div className="contact_card-icon">
              <FontAwesomeIcon icon={faPhone} />
            </div>
            <div className="contact_card-orb contact_card-orb-1"></div>
            <div className="contact_card-orb contact_card-orb-2"></div>
            <h4>Call Us</h4>
            <a className="contact_link" href="tel:+1 (205) 521-2404">+1 (205) 521-2404</a>
            <a className="contact_link" href="tel:+919634377090">+91 9634377090</a>
          </div>

          <div className="contact_card contact_card-3">
            <div className="contact_card-icon">
              <FontAwesomeIcon icon={faLocationDot} />
            </div>
            <div className="contact_card-orb contact_card-orb-1"></div>
            <div className="contact_card-orb contact_card-orb-2"></div>
            <h4>Visit Us</h4>
            <address className="contact_address">
              3430 Winter Wood CT<br/>Marietta, GA30062<br/>US
            </address>
          </div>
        </div>

        {/* Contact Form Section with enhanced animations */}
        <div className="contact_form-section">
          <div className="contact_form-container">
            <div className="contact_form-left">
              <div className="contact_form-content">
                <div className="contact_logo-wrapper">
                  <img src={contactUsLogo} alt="Surya Group Logo" />
                </div>
                <h2 className="contact_form-title">
                  <span className="contact_form-title-line contact_form-title-line-1">Let's Start a</span>
                  <span className="contact_form-title-line contact_form-title-line-2">Conversation</span>
                </h2>
                <p className="contact_form-description">
                  We are always eager to hear from you! Whether you have questions, suggestions, 
                  or would like to discuss how we can assist you, feel free to get in touch. 
                  Our team is committed to providing timely support and addressing all inquiries with care.
                </p>
                <div className="contact_form-features">
                  <div className="contact_feature contact_feature-1">
                    <div className="contact_feature-dot"></div>
                    <span>24/7 Support</span>
                  </div>
                  <div className="contact_feature contact_feature-2">
                    <div className="contact_feature-dot"></div>
                    <span>Quick Response</span>
                  </div>
                  <div className="contact_feature contact_feature-3">
                    <div className="contact_feature-dot"></div>
                    <span>Expert Assistance</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact_form-right">
              <div className="contact_form-glass">
                <div className="contact_form-particles">
                  <div className="contact_form-particle contact_form-particle-1"></div>
                  <div className="contact_form-particle contact_form-particle-2"></div>
                  <div className="contact_form-particle contact_form-particle-3"></div>
                </div>
                <h3 className="contact_form-heading">
                  <span className="contact_form-heading-text">Send us a Message</span>
                </h3>
                <form onSubmit={handleSubmit} className="contact_form">
                  <div className="contact_input-group contact_input-group-1">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="contact_input"
                      placeholder=" "
                      required
                    />
                    <label htmlFor="name" className="contact_label">Your Name</label>
                    <div className="contact_input-highlight"></div>
                  </div>

                  <div className="contact_input-group contact_input-group-2">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      onChange={handleChange}
                      value={formData.email}
                      className="contact_input"
                      placeholder=" "
                      required
                    />
                    <label htmlFor="email" className="contact_label">Your Email</label>
                    <div className="contact_input-highlight"></div>
                  </div>

                  <div className="contact_input-group contact_input-group-3">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="contact_textarea"
                      placeholder=" "
                      rows="4"
                      required
                    ></textarea>
                    <label htmlFor="message" className="contact_label">Your Message</label>
                    <div className="contact_input-highlight"></div>
                  </div>

                  <button 
                    type="submit" 
                    className={`contact_submit-btn ${isLoading ? 'contact_submit-loading' : ''}`}
                    disabled={isLoading}
                  >
                    <span className="contact_submit-btn-bg"></span>
                    {isLoading ? (
                      <>
                        <FontAwesomeIcon icon={faSpinner} spin />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faPaperPlane} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}