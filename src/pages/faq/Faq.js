import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../styles/Faqs.css";

export default function Faq() {
  const [expandedItems, setExpandedItems] = useState({});
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Add scroll animation for FAQ items
    const handleScroll = () => {
      const elements = document.querySelectorAll('.faq_category');
      elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
          el.classList.add('faq_animate');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Toggle function for a specific FAQ item
  const toggleFAQ = (index) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // FAQ Data
  const faqData = [
    {
      category: "Supports FAQs",
      items: [
        {
          question: "How can I contact customer support?",
          answer:
            'You can reach us via email at <a href="mailto:info@suryagroup.us">info@suryagroup.us</a> or <a href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3qbLnMjn4KgcVjoZHNhlHnYs2QqLJ5GH6Vg35YbPfpiS3aV1tt_C58uqHZMNmjxF7LKzSuq1pG?gv=true" target="_blank">schedule a meeting</a> during business hours.',
        },
        {
          question: "What is the typical response time for support inquiries?",
          answer: "Our team strives to respond within 24 hours to all inquiries.",
        },
        {
          question: "Do you offer live chat support?",
          answer:
            "Yes, live chat support is available during working hours through our website.",
        },
        {
          question: "What kind of technical support is provided?",
          answer:
            "We help with account setup, platform navigation, and resolving technical issues.",
        },
        {
          question: "Is multilingual support available?",
          answer: "Yes, we provide support in English to cater to a diverse clientele.",
        },
      ],
    },
    {
      category: "Future FAQs",
      items: [
        {
          question: "What are the upcoming features of Surya Group's platform?",
          answer:
            "We continuously work on improving our platform. Stay tuned for updates and new features tailored for construction professionals.",
        },
        {
          question: "Will Surya Group expand its services beyond estimation?",
          answer:
            "Yes, we aim to broaden our service offerings to include more project management solutions.",
        },
        {
          question: "How can I suggest new features or improvements?",
          answer:
            "We value your feedback! Please get in touch with us through our feedback form or email to share your suggestions.",
        },
        {
          question: "Can I access training to use the new features?",
          answer:
            "Absolutely! We'll provide training materials and dedicated support for all updates.",
        },
      ],
    },
    {
      category: "Payment FAQs",
      items: [
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept credit/debit cards, and digital payments through popular platforms.",
        },
        {
          question: "Are there any discounts for long-term contracts?",
          answer:
            "Yes, we offer competitive discounts for long-term partnerships. Please contact us for details.",
        },
        {
          question: "Is there a refund policy?",
          answer:
            'Yes, refunds are processed as per our cancellation and refund policy. For more, <a href="/policy/#refund_policy">click here</a>.',
        },
        {
          question: "Do you offer payment plans?",
          answer:
            "Yes, flexible payment options are available for larger projects.",
        },
        {
          question: "How do I receive invoices for payments?",
          answer: "Invoices will be sent to your registered email.",
        },
      ],
    },
    {
      category: "User FAQs",
      items: [
        {
          question: "Do I need to register to use the Surya Group platform?",
          answer:
            "Yes, registration is mandatory to access the platform. Separate accounts are available for client users (Subcontractors, General Contractors, Builders, Project Managers) and admin users.",
        },
        {
          question:
            "Can I add other team members from my company to the platform?",
          answer:
            "Yes, registered clients can invite and add other users from their company to collaborate on projects.",
        },
        {
          question: "What are the differences between client and admin user roles?",
          answer:
            "Client users can view and manage their projects, send bids, and track progress, while admin users oversee platform management and provide support.",
        },
        {
          question: "How do I recover my account if I forget my login credentials?",
          answer:
            'You can reset your password using the "Forgot Password" option on the login page or contact support for help.',
        },
        {
          question:
            "Can multiple users from the same company work on the platform simultaneously?",
          answer:
            "Yes, our platform supports multiple users from the same company working collaboratively in real time.",
        },
        {
          question:
            "How do I update my account details or permissions for team members?",
          answer:
            "You can manage your account and permissions for added users through your profile settings.",
        },
        {
          question: "What should I do if I meet an error while adding a user?",
          answer:
            "Please ensure all required fields are correctly filled. If the issue persists, contact our support team for help.",
        },
      ],
    },
  ];

  return (
    <section className="faq_section">
      {/* Animated background elements */}
      <div className="faq_animated-bg">
        <div className="faq_bg-circle faq_bg-circle-1"></div>
        <div className="faq_bg-circle faq_bg-circle-2"></div>
        <div className="faq_bg-circle faq_bg-circle-3"></div>
        <div className="faq_bg-dots faq_bg-dots-1"></div>
        <div className="faq_bg-dots faq_bg-dots-2"></div>
      </div>
      
      <div className="faq_main-width">
        <div className={`faq_main ${isVisible ? 'faq_fade-in' : ''}`}>
          <div className="faq_header">
            <h1 className="faq_heading">Frequently Asked <span className="faq_accent">Questions</span></h1>
            <p className="faq_intro">
              Do you have any questions about SuryaGroup and estimation? See the
              list below for our most frequently asked questions. If your
              questions are not listed here, please
              <Link to="/contact-us" className="faq_link"> contact us</Link>.
            </p>
          </div>
          
          <div className="faq_grid">
            {faqData.map((faqCategory, categoryIndex) => (
              <div 
                key={categoryIndex} 
                className="faq_category"
                style={{ animationDelay: `${categoryIndex * 0.2}s` }}
              >
                <div className="faq_category-card">
                  <h3 className="faq_category-title">{faqCategory.category}</h3>
                  <div className="faq_items">
                    {faqCategory.items.map((item, itemIndex) => {
                      const faqIndex = `${categoryIndex}-${itemIndex}`;
                      const isExpanded = expandedItems[faqIndex];

                      return (
                        <div 
                          key={itemIndex} 
                          className={`faq_item ${isExpanded ? 'faq_item-expanded' : ''}`}
                        >
                          <div 
                            className="faq_question"
                            onClick={() => toggleFAQ(faqIndex)}
                          >
                            <span className="faq_question-text">{item.question}</span>
                            <button
                              className="faq_toggle"
                            >
                              <svg 
                                className={`faq_toggle-icon ${isExpanded ? 'faq_toggle-icon-rotated' : ''}`} 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 24 24" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                              >
                                <polyline points="6 9 12 15 18 9"></polyline>
                              </svg>
                            </button>
                          </div>
                          <div
                            className="faq_answer"
                            style={{
                              maxHeight: isExpanded ? "500px" : "0",
                            }}
                          >
                            <div className="faq_answer-content">
                              <p dangerouslySetInnerHTML={{ __html: item.answer }} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}