document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const toggle = document.getElementById('navToggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = getComputedStyle(nav).display !== 'none';
      const willOpen = !isOpen;
      nav.style.display = willOpen ? 'flex' : 'none';
      toggle.setAttribute('aria-expanded', String(willOpen));
    });
  }

  // Scroll-triggered animations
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

  // Observe elements for scroll animations
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  animateElements.forEach(el => observer.observe(el));

  // Add smooth scroll for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add parallax effect to hero section
  let ticking = false;
  function updateParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
      const rate = scrolled * -0.5;
      hero.style.transform = `translateY(${rate}px)`;
    }
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick);

  // Add floating animation to mockup card on mouse move
  const mockupCard = document.querySelector('.mockup-card');
  if (mockupCard) {
    mockupCard.addEventListener('mousemove', (e) => {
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
    });

    mockupCard.addEventListener('mouseleave', () => {
      mockupCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      mockupCard.style.boxShadow = '0 30px 60px rgba(0,0,0,0.45)';
      mockupCard.style.borderColor = 'var(--border)';
      mockupCard.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.00)), #0c141c';
    });

    // Add click effect
    mockupCard.addEventListener('click', () => {
      mockupCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(40px) scale(1.1)';
      setTimeout(() => {
        mockupCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(30px) scale(1.05)';
      }, 150);
    });
  }

  // Add staggered animation to feature cards
  const featureCards = document.querySelectorAll('.card--feature');
  featureCards.forEach((card, index) => {
    card.style.animationDelay = `${0.1 + index * 0.1}s`;
  });

  // Add click ripple effect to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add typing effect to hero title
  const heroTitle = document.querySelector('.hero h1');
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    };
    
    // Start typing after initial animations
    setTimeout(typeWriter, 2000);
  }

  // Add scroll progress indicator
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--primary));
    z-index: 1000;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrolled + '%';
  });
});


