import React, { useEffect, useRef } from 'react';

const Screens = () => {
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

  const screens = ['Camera', 'Analysis', 'History'];

  return (
    <section id="screens" className="section" ref={sectionRef}>
      <div className="container">
        <h2 className="section__title animate-on-scroll">In the app</h2>
        <div className="screens">
          {screens.map((screen, index) => (
            <div key={index} className="screen-card">
              <span>{screen}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Screens;
