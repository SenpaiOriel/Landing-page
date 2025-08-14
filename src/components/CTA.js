import React, { useEffect, useRef } from 'react';
import { useButtonRipple } from '../hooks/useButtonRipple';

const CTA = () => {
  const sectionRef = useRef(null);
  const createRipple = useButtonRipple();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    const animateElements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    if (animateElements) {
      animateElements.forEach(el => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="cta" className="cta" ref={sectionRef}>
      <div className="container cta__inner">
        <div className="cta__text animate-on-scroll">
          <h2>Ready to get started?</h2>
          <p>Start using Crop MD today and keep your crops healthy with confidence.</p>
        </div>
        <div className="cta__actions">
          <a className="btn btn--primary" href="#" onClick={(e) => { createRipple(e); scrollToSection('download'); }}>Open App</a>
          <a className="btn btn--ghost" href="#features" onClick={(e) => { createRipple(e); scrollToSection('features'); }}>Explore Features</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
