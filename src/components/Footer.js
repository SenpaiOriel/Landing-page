import React from 'react';
import logo from '../logo.png';

const Footer = ({ year }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <img className="brand__logo" src={logo} alt="Crop MD Logo" />
          <span className="brand__name">Crop MD</span>
        </div>
        <p>© {year} Crop MD. All rights reserved.</p>
        <div className="footer__links">
          <a href="#features" onClick={() => scrollToSection('features')}>Features</a>
          <a href="#how" onClick={() => scrollToSection('how')}>How it works</a>
          <a href="#screens" onClick={() => scrollToSection('screens')}>Screens</a>
          <a href="#download" onClick={() => scrollToSection('download')}>Download</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
