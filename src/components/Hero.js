import React, { useEffect, useState, useRef } from 'react';
import bgImage from '../bg.jpg';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const mockupRef = useRef(null);
  const heroRef = useRef(null);

  const fullText = "Diagnose crop issues in seconds";

  // Typing effect
  useEffect(() => {
    let i = 0;
    const typeWriter = () => {
      if (i < fullText.length) {
        setTypedText(fullText.substring(0, i + 1));
        i++;
        setTimeout(typeWriter, 100);
      } else {
        setIsTypingComplete(true);
      }
    };
    
    // Start typing after initial animations
    const timer = setTimeout(typeWriter, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Parallax effect
  useEffect(() => {
    let ticking = false;
    
    const updateParallax = () => {
      const scrolled = window.pageYOffset;
      if (heroRef.current) {
        const rate = scrolled * -0.5;
        heroRef.current.style.transform = `translateY(${rate}px)`;
      }
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick);
    return () => window.removeEventListener('scroll', requestTick);
  }, []);

  // Mockup card interactions
  useEffect(() => {
    const mockupCard = mockupRef.current;
    if (!mockupCard) return;

    const handleMouseMove = (e) => {
      const rect = mockupCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 8;
      const rotateY = (centerX - x) / 8;
      
      mockupCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(30px)`;
      mockupCard.style.boxShadow = '0 50px 100px rgba(0,0,0,0.6), 0 0 80px rgba(212,175,55,0.5), 0 0 120px rgba(212,175,55,0.3)';
      mockupCard.style.borderColor = 'rgba(212,175,55,0.8)';
      mockupCard.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04)), #0c141c';
    };

    const handleMouseLeave = () => {
      mockupCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      mockupCard.style.boxShadow = '0 30px 60px rgba(0,0,0,0.45)';
      mockupCard.style.borderColor = 'var(--border)';
      mockupCard.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.00)), #0c141c';
    };

    const handleClick = () => {
      mockupCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(40px) scale(1.1)';
      setTimeout(() => {
        mockupCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(30px) scale(1.05)';
      }, 150);
    };

    mockupCard.addEventListener('mousemove', handleMouseMove);
    mockupCard.addEventListener('mouseleave', handleMouseLeave);
    mockupCard.addEventListener('click', handleClick);

    return () => {
      mockupCard.removeEventListener('mousemove', handleMouseMove);
      mockupCard.removeEventListener('mouseleave', handleMouseLeave);
      mockupCard.removeEventListener('click', handleClick);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      className="hero" 
      ref={heroRef}
      style={{
        background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container hero__content">
        <div className="hero__text">
          <h1>
            {typedText}
            {!isTypingComplete && <span className="cursor">|</span>}
          </h1>
          <p>Crop MD uses your phone's camera and smart analysis to help you detect crop diseases, keep a record, and act fast.</p>
          <div className="hero__cta">
            <a href="#cta" className="btn btn--primary" onClick={() => scrollToSection('cta')}>Get Started</a>
            <a href="#features" className="btn btn--ghost" onClick={() => scrollToSection('features')}>Learn More</a>
          </div>
          <div className="hero__badges">
            <span className="badge">Fast</span>
            <span className="badge">Accurate</span>
            <span className="badge">Mobile-first</span>
          </div>
        </div>
        <div className="hero__visual">
          <div className="mockup-card" ref={mockupRef} aria-hidden="true">
            <div className="mockup-card__camera"></div>
            <div className="mockup-card__content">
              <div className="mockup-card__chip"></div>
              <div className="mockup-card__line"></div>
              <div className="mockup-card__line mockup-card__line--short"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
