import React, { useEffect, useRef } from 'react';

const HowItWorks = () => {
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

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      number: '01',
      title: 'Open the Camera',
      description: 'Use the in‑app camera to capture the affected crop area with good lighting.'
    },
    {
      number: '02',
      title: 'Analyze',
      description: 'We process your image and surface potential issues to consider.'
    },
    {
      number: '03',
      title: 'Act & Track',
      description: 'Take action using our guidance and keep a record for future reference.'
    }
  ];

  return (
    <section id="how" className="section section--alt" ref={sectionRef}>
      <div className="container how">
        <h2 className="section__title animate-on-scroll">How it works</h2>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={index}>
              <span className="steps__num">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
