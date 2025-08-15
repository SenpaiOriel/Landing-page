import React, { useEffect, useRef } from 'react';

const Download = () => {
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

  const downloadOptions = [
    {
      icon: '📱',
      title: 'iOS App',
      description: 'Available on the App Store',
      buttonText: 'Download on App Store',
      buttonType: 'primary',
      iconPath: 'M18.71 19.5c-.83 1.24-2.71 2.5-4.71 2.5-2.5 0-4.5-1.5-4.5-1.5s-2 1.5-4.5 1.5c-2 0-3.88-1.26-4.71-2.5C.5 17.44 0 15.97 0 14.5c0-1.47.5-2.94 1.29-4.5C2.12 8.76 4 7.5 6 7.5c2.5 0 4.5 1.5 4.5 1.5s2-1.5 4.5-1.5c2 0 3.88 1.26 4.71 2.5C20.5 11.56 21 13.03 21 14.5c0 1.47-.5 2.94-1.29 4.5zM12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
      link: 'https://apps.apple.com/app/crop-md/id1234567890',
      target: '_blank'
    },
    {
      icon: '🤖',
      title: 'Android App',
      description: 'Available on Google Play',
      buttonText: 'Get it on Google Play',
      buttonType: 'primary',
      iconPath: 'M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z',
      link: 'https://play.google.com/store/apps/details?id=com.cropmd.app',
      target: '_blank'
    },
    // {
    //   icon: '💻',
    //   title: 'Web App',
    //   description: 'Use in your browser',
    //   buttonText: 'Open Web App',
    //   buttonType: 'ghost',
    //   iconPath: 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z',
    //   link: 'https://web.cropmd.com',
    //   target: '_blank'
    // }
  ];

  const downloadFeatures = [
    { icon: '🔒', text: 'Free to download' },
    { icon: '📱', text: 'iOS & Android apps' },
    { icon: '⚡', text: 'Instant access' }
  ];

  return (
    <section id="download" className="section section--alt" ref={sectionRef}>
      <div className="container">
        <h2 className="section__title animate-on-scroll">Download Crop MD</h2>
        <p className="section__subtitle text-center">Get the app on your device and start monitoring your crops today</p>
        
        <div className="download-options">
          {downloadOptions.map((option, index) => (
            <div key={index} className="download-card">
              <div className="download-card__icon">{option.icon}</div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <a href={option.link} target={option.target} className={`btn btn--${option.buttonType} download-btn`}>
                <svg className="download-btn__icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d={option.iconPath} />
                </svg>
                {option.buttonText}
              </a>
            </div>
          ))}
        </div>
        
        <div className="download-features">
          {downloadFeatures.map((feature, index) => (
            <div key={index} className="download-feature">
              <span className="download-feature__icon">{feature.icon}</span>
              <span>{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Download;
