import React, { useEffect, useState } from 'react';
import logo from "../../assets/images/logo.png";
import '../../styles/blog.css';

export default function Blog() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Add scroll animation for blog items
    const handleScroll = () => {
      const elements = document.querySelectorAll('.blog_item');
      elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
          el.classList.add('blog_animate');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const blogData = [
    {
      title: "Top 10 Contractor Strategies for Success in 2025",
      author: "Surya Group",
      date: "Oct 11, 2024",
      excerpt: "As we approach 2025, the construction industry continues to evolve, presenting both challenges and opportunities for contractors. Whether your focus is residential, multifamily, or commercial projects, implementing these top 10 strategies will position you for success in the coming years....",
      link: "https://www.linkedin.com/pulse/top-10-contractor-strategies-success-2025-suryagorup-steac/?trackingId=UPeO3nCmaZ4QsxlcBiQz8A%3D%3D"
    },
    {
      title: "The Secrets to Winning Construction Bids",
      author: "Surya Group",
      date: "May 20, 2024",
      excerpt: "Have you been struggling to secure construction bids? The key might be in shifting your perspective to align with the priorities of the project owners or general contractors. In this blog post, we'll delve into essential tips and strategies to help you win more construction bids by understanding what truly matters to the decision-makers in the industry......",
      link: "https://www.linkedin.com/pulse/elevate-your-space-magic-color-cool-vs-warm-hues-unveiled-m0psc/"
    },
    {
      title: "Elevate Your Space with the Magic of Color: Cool vs. Warm Hues Unveiled🎨",
      author: "Surya Group",
      date: "Nov 12, 2024",
      excerpt: "Unlock the true potential of your interior spaces by harnessing the captivating power of color. As painting experts, we know that the temperature of your color palette - whether cool or warm - can dramatically reshape the ambiance, mood, and overall aesthetic of a room. In this enlightening exploration, we'll guide you through the unique qualities of cool and warm tones, empowering you to curate color palettes that elevate your living experience....",
      link: "https://www.linkedin.com/pulse/elevate-your-space-magic-color-cool-vs-warm-hues-unveiled-m0psc/"
    }
  ];

  return (
    <section className="blog_section">
      {/* Animated background elements */}
      <div className="blog_animated-bg">
        <div className="blog_bg-circle blog_bg-circle-1"></div>
        <div className="blog_bg-circle blog_bg-circle-2"></div>
        <div className="blog_bg-circle blog_bg-circle-3"></div>
        <div className="blog_bg-dots blog_bg-dots-1"></div>
        <div className="blog_bg-dots blog_bg-dots-2"></div>
      </div>
      
      <div className="blog_main-width">
        <div className={`blog_main ${isVisible ? 'blog_fade-in' : ''}`}>
          <h1 className="blog_heading">Estimating <span className="blog_accent">Blogs</span></h1>
          <div className="blog_grid">

            {blogData.map((blog, index) => (
              <div 
                key={index} 
                className="blog_item"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="blog_card">
                  <div className="blog_content">
                    <h5 className="blog_title">{blog.title}</h5>
                    <div className="blog_meta">
                      <div className="blog_author">
                        <div className="blog_logo-wrapper">
                          <img src={logo} alt="SuryaGroup logo"/>
                        </div>
                        <a href="https://suryagoup.us/">{blog.author}</a>
                        <span className="blog_dot">.</span>
                        <span className="blog_date">{blog.date}</span>
                      </div>
                    </div>
                    <p className="blog_excerpt">{blog.excerpt}</p>
                  </div>
                  <div className="blog_action">
                    <a className='blog_btn' target='_blank' rel="noopener noreferrer" href={blog.link}>
                      Read more
                      <svg className="blog_btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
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