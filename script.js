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
if (typeof gsap !== 'undefined') {
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero animations - stagger animation on load
  gsap.to('.animate', {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out'
  });

  // Ensure all cards and titles are always 100% visible (no blank scroll traps)
  gsap.set('.animate-card, .section-title, .service-card, .pricing-card, .testimonial-card, .result-card, .faq-item, .step, .trust-card', {
    opacity: 1,
    clearProps: 'transform'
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
}

// ========== SCROLL EFFECTS ==========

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
