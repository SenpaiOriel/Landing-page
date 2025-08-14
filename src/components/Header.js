import React, { useState, useEffect } from 'react';
import logo from '../logo.png';

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsNavOpen(false);
    setActiveSection(sectionId);
  };

  // Track active section on scroll and header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['features', 'how', 'screens', 'download', 'cta'];
      const scrollPosition = window.scrollY + 100;
      const header = document.querySelector('.header');

      // Add scroll effect to header
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }

      // Track active section
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="brand" aria-label="Crop MD home">
          <img className="brand__logo" src={logo} alt="Crop MD Logo" />
          <span className="brand__name">Crop MD</span>
        </a>
        
        <nav className={`nav ${isNavOpen ? 'nav--open' : ''}`} id="navMenu" aria-label="Primary">
          <a 
            href="#features" 
            onClick={() => scrollToSection('features')}
            className={`nav-link ${activeSection === 'features' ? 'nav-link--active' : ''}`}
          >
            Features
          </a>
          <a 
            href="#how" 
            onClick={() => scrollToSection('how')}
            className={`nav-link ${activeSection === 'how' ? 'nav-link--active' : ''}`}
          >
            How it works
          </a>
          <a 
            href="#screens" 
            onClick={() => scrollToSection('screens')}
            className={`nav-link ${activeSection === 'screens' ? 'nav-link--active' : ''}`}
          >
            Screens
          </a>
          <a 
            href="#download" 
            onClick={() => scrollToSection('download')}
            className={`nav-link ${activeSection === 'download' ? 'nav-link--active' : ''}`}
          >
            Download
          </a>
          <a 
            href="#cta" 
            className="btn btn--sm btn--primary nav-cta" 
            onClick={() => scrollToSection('cta')}
          >
            Get Started
          </a>
        </nav>
        
        <button 
          className="nav-toggle" 
          id="navToggle" 
          aria-label="Toggle navigation" 
          aria-controls="navMenu" 
          aria-expanded={isNavOpen}
          onClick={toggleNav}
        >
          ☰
        </button>
      </div>
    </header>
  );
};

export default Header;
