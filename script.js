// ========== UTILITY FUNCTIONS ==========

// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Scroll to contact section
function scrollToContact() {
  const contact = document.getElementById('contact');
  if (contact) {
    contact.scrollIntoView({ behavior: 'smooth' });
  }
}

// Open WhatsApp
function openWhatsApp() {
  window.open('https://wa.me/923201292512', '_blank', 'noopener,noreferrer');
}

// Mobile menu toggle
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    navLinks.classList.toggle('active');
  }
}

// Close mobile menu when a nav link or CTA button is clicked
document.querySelectorAll('.nav-links a, .nav-links button').forEach((item) => {
  item.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      navLinks.classList.remove('active');
    }
  });
});

// FAQ Toggle
function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  const toggle = element.querySelector('.faq-toggle');

  // Close all other FAQs
  document.querySelectorAll('.faq-answer').forEach((item) => {
    if (item !== answer) {
      item.classList.remove('open');
      item.previousElementSibling.querySelector('.faq-toggle').classList.remove('open');
    }
  });

  // Toggle current FAQ
  answer.classList.toggle('open');
  toggle.classList.toggle('open');
}

// ========== GSAP ANIMATIONS ==========
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero animations - stagger animation on load
  gsap.to('.animate', {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out'
  });

  // Navbar animation
  gsap.from('.navbar', {
    y: -50,
    opacity: 0,
    duration: 0.8
  });

  // Trust cards animation
  gsap.from('.trust-card', {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.trust-grid',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // How It Works steps animation
  gsap.from('.step', {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.steps-container',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // Section title animations
  gsap.utils.toArray('.section-title').forEach((title) => {
    gsap.from(title, {
      opacity: 0,
      y: 25,
      duration: 0.6,
      scrollTrigger: {
        trigger: title,
        start: 'top 95%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Stats counter animation (preserves commas, +, and %)
  gsap.utils.toArray('.stat h3').forEach((stat) => {
    const rawText = stat.innerText.trim();
    const numericTarget = parseInt(rawText.replace(/,/g, ''), 10);
    const suffix = rawText.replace(/[0-9,]/g, '');
    const counter = { val: 0 };

    gsap.to(counter, {
      val: numericTarget,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        stat.textContent = Math.round(counter.val).toLocaleString() + suffix;
      },
      scrollTrigger: {
        trigger: stat,
        start: 'top 95%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Trust cards hover effect
  gsap.utils.toArray('.trust-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        duration: 0.3,
        boxShadow: '0 20px 50px rgba(255, 215, 0, 0.1)',
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        duration: 0.3,
        boxShadow: 'none',
        ease: 'power2.out'
      });
    });
  });

  // Service cards animation
  gsap.from('.service-card', {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // Pricing cards animation
  gsap.from('.pricing-card', {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.pricing-grid',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // Testimonial cards animation
  gsap.from('.testimonial-card', {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.testimonials-grid',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // Results cards animation
  gsap.from('.result-card', {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.results-grid',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // FAQ items animation
  gsap.from('.faq-item', {
    opacity: 0,
    x: -20,
    duration: 0.5,
    stagger: 0.08,
    scrollTrigger: {
      trigger: '.faq-container',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  // Button hover animations
  gsap.utils.toArray('.btn').forEach((button) => {
    button.addEventListener('mouseenter', () => {
      gsap.to(button, {
        duration: 0.2,
        scale: 1.05,
        ease: 'power2.out'
      });
    });

    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        duration: 0.2,
        scale: 1,
        ease: 'power2.out'
      });
    });
  });

  // Animated text reveal on load
  gsap.to('.hero-title', {
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out'
  });
}

// ========== SCROLL EFFECTS ==========

// Navbar scroll effect
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
  navbar.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 80) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

    if (scrollTop > 50) {
      navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
}

// ========== PARALLAX EFFECT ==========

const heroOverlay = document.querySelector('.hero-overlay');

window.addEventListener('scroll', () => {
  if (heroOverlay) {
    const scrollTop = window.pageYOffset;
    const parallaxSpeed = scrollTop * 0.5;
    heroOverlay.style.transform = `translateY(${parallaxSpeed}px)`;
  }
});

// ========== PERFORMANCE OPTIMIZATION ==========

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.backgroundImage = entry.target.getAttribute('data-bg');
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('[data-bg]').forEach((img) => imageObserver.observe(img));
}

// ========== EVENT LISTENERS ==========

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========== PAGE LOAD ==========

window.addEventListener('load', () => {
  if (typeof gsap !== 'undefined') {
    gsap.globalTimeline.timeScale(1);
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }
  document.body.classList.add('loaded');
});

// ========== ADDITIONAL UTILITIES ==========

let interactionCount = 0;

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
    interactionCount++;
    console.log(`User interaction: ${interactionCount}`);
  }
});
