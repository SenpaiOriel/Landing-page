import React, { useEffect, useRef } from 'react';

const Features = () => {
  const sectionRef = useRef(null);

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

    // Add staggered animation to feature cards
    const featureCards = sectionRef.current?.querySelectorAll('.card--feature');
    if (featureCards) {
      featureCards.forEach((card, index) => {
        card.style.animationDelay = `${0.1 + index * 0.1}s`;
      });
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: '📷',
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning provides high accuracy in disease identification from your photos.',
      highlight: 'High Accuracy'
    },
    {
      icon: '🔒',
      title: 'Enterprise Security',
      description: 'Bank-level encryption and GDPR compliance. Your farm data stays completely private.',
      highlight: 'GDPR Compliant'
    },
    {
      icon: '📊',
      title: 'Smart Analytics',
      description: 'Track crop health trends, predict issues, and optimize yields with data-driven insights.',
      highlight: 'Predictive AI'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Get results quickly. Works offline and syncs when you\'re back online.',
      highlight: 'Fast Processing'
    }
  ];

  return (
    <section id="features" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section__header animate-on-scroll">
          <h2 className="section__title">Why Farmers Choose Crop MD</h2>
        </div>
        <div className="features">
          {features.map((feature, index) => (
            <div key={index} className="card card--feature">
              <div className="card__icon">{feature.icon}</div>
              <h3 className="card__title">{feature.title}</h3>
              <p className="card__desc">{feature.description}</p>
              <div className="card__highlight">{feature.highlight}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
