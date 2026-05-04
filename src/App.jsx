import React, { useState } from 'react';
import './App.css';

// Import images
import heroImg from './assets/hero.png';
import heroBg from './assets/hero_bg.jpg';
import aboutImg from './assets/about.jpg';
import project1 from './assets/project1.jpg';
import project2 from './assets/project2.jpg';
import project3 from './assets/project3.jpg';
import project4 from './assets/project4.jpg';
import partnerImg from './assets/partner img.jpg';
import siteLogo from './assets/site-logo.png';
import saas from './assets/saas.png';

// Logo imports
import logo1 from './assets/logo1.png';
import logo2 from './assets/logo2.png';
import logo3 from './assets/logo3.png';
import logo4 from './assets/logo4.png';
import logo5 from './assets/logo5.png';
import logo6 from './assets/logo6.png';
import logo7 from './assets/logo7.png';
import logo8 from './assets/logo8.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8];
  const projects = [
    { img: project1, title: 'Modern E-commerce', category: 'Web Development' },
    { img: project2, title: 'Brand Identity', category: 'Graphic Design' },
    { img: project3, title: 'SaaS Dashboard', category: 'UI/UX Design' },
    { img: project4, title: 'Mobile App', category: 'App Development' },
  ];

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar glass">
        <div className="container nav-content">
          <div className="logo">
            <img src={siteLogo} alt="Aetherial" className="logo-img" />
            <span className="logo-text">AETHERIAL</span>
          </div>

          <button className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-links ${isMenuOpen ? 'mobile-active' : ''}`}>
            <li><a href="#home" onClick={closeMenu}>Home</a></li>
            <li><a href="#services" onClick={closeMenu}>Services</a></li>
            <li><a href="#portfolio" onClick={closeMenu}>Portfolio</a></li>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#contact" className="btn btn-primary btn-small" onClick={closeMenu}>Get Started</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-text animate-fade-in">
            <span className="badge">Digital Excellence</span>
            <h1>Architecting <span className="gradient-text">Future-Proof</span> Digital Experiences</h1>
            <p>We blend creativity with cutting-edge technology to transform your vision into a digital masterpiece.</p>
            <div className="hero-btns">
              <a href="#portfolio" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-outline">Let's Talk</a>
            </div>
          </div>
          <div className="hero-image animate-fade-in">
            <img src={heroImg} alt="Digital Agency" />
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients">
        <div className="container">
          <p className="clients-title">Trusted by industry leaders</p>
          <div className="logo-marquee">
            <div className="marquee-content">
              {logos.concat(logos).map((logo, index) => (
                <img key={index} src={logo} alt={`Client ${index}`} className="client-logo" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Our Expertise</h2>
          <div className="services-grid">
            <div className="service-card glass">
              <div className="service-icon">🌐</div>
              <h3>Web Development</h3>
              <p>Scalable, high-performance websites built with the latest technologies.</p>
            </div>
            <div className="service-card glass">
              <div className="service-icon">🎨</div>
              <h3>Creative Design</h3>
              <p>Stunning visuals and branding that capture your audience's attention.</p>
            </div>
            <div className="service-card glass">
              <div className="service-icon">📱</div>
              <h3>App Development</h3>
              <p>Intuitive mobile applications designed for seamless user experiences.</p>
            </div>
            <div className="service-card glass">
              <div className="service-icon">🚀</div>
              <h3>Digital Strategy</h3>
              <p>Data-driven marketing and growth strategies to scale your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container about-grid">
          <div className="about-image">
            <img src={aboutImg} alt="About Us" className="glass-image" />
          </div>
          <div className="about-content">
            <h2 className="section-title text-left">We are more than just an agency</h2>
            <p>At Aetherial, we believe that every brand has a unique story. Our mission is to tell that story through innovative digital solutions that drive results.</p>
            <ul className="stats">
              <li>
                <span className="stat-num">10+</span>
                <span className="stat-label">Years Exp</span>
              </li>
              <li>
                <span className="stat-num">250+</span>
                <span className="stat-label">Projects Done</span>
              </li>
              <li>
                <span className="stat-num">50+</span>
                <span className="stat-label">Awards Won</span>
              </li>
            </ul>
            <a href="#contact" className="btn btn-primary">Learn More</a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <h2 className="section-title">Featured Work</h2>
          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <div key={index} className="portfolio-item glass">
                <div className="project-image">
                  <img src={project.img} alt={project.title} />
                  <div className="project-overlay">
                    <span className="category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <a href="#" className="view-btn">View Case Study →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container contact-content glass">
          <div className="contact-info">
            <h2>Ready to start your project?</h2>
            <p>Get in touch with us today and let's build something extraordinary together.</p>
            <div className="partner-section">
              <img src={partnerImg} alt="Partner" className="partner-img" />
              <p>Working with the best partners in the industry.</p>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Full Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email Address" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Tell us about your project" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <img src={siteLogo} alt="Aetherial" className="logo-img" />
                <span className="logo-text">AETHERIAL</span>
              </div>
              <p>Creating digital wonders since 2014.</p>
            </div>
            <div className="footer-links">
              <h4>Explore</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Contact</h4>
              <p>hello@aetherial.digital</p>
              <p>+1 234 567 890</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Aetherial Digital By Salman@WebX4u. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
