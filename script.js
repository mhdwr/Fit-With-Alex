// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.style.background = 'rgba(250,250,248,0.98)';
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
  } else {
    navbar.style.background = 'rgba(250,250,248,0.92)';
    navbar.style.boxShadow = 'none';
  }
});

// Active nav link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#1a1a1a';
      link.style.fontWeight = '600';
    } else {
      link.style.fontWeight = '';
    }
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll(
  '.program-card, .result-card, .about-grid, .contact-inner, .cert-item'
);
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = entry.target.classList.contains('featured-card')
          ? 'scale(1.03) translateY(0)'
          : 'translateY(0)';
      }, i * 120);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = el.classList.contains('featured-card')
    ? 'scale(1.03) translateY(25px)'
    : 'translateY(25px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  revealObs.observe(el);
});

// Hero reveal
const heroLeft = document.querySelector('.hero-left');
const heroRight = document.querySelector('.hero-right');
if (heroLeft) {
  heroLeft.style.opacity = '0';
  heroLeft.style.transform = 'translateX(-30px)';
  setTimeout(() => {
    heroLeft.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
    heroLeft.style.opacity = '1';
    heroLeft.style.transform = 'translateX(0)';
  }, 200);
}
if (heroRight) {
  heroRight.style.opacity = '0';
  heroRight.style.transform = 'translateX(30px)';
  setTimeout(() => {
    heroRight.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
    heroRight.style.opacity = '1';
    heroRight.style.transform = 'translateX(0)';
  }, 400);
}

// Counter animation
const counters = document.querySelectorAll('.hstat-n');
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const original = el.textContent;
      const num = parseInt(original);
      if (!isNaN(num)) {
        let count = 0;
        const increment = Math.ceil(num / 50);
        const suffix = original.replace(/[0-9]/g, '');
        const timer = setInterval(() => {
          count += increment;
          if (count >= num) {
            count = num;
            clearInterval(timer);
          }
          el.textContent = count + suffix;
        }, 35);
      }
      countObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(el => countObs.observe(el));

// Program card hover
document.querySelectorAll('.program-card:not(.featured-card)').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = '#c9a84c';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '';
  });
});

// Result card hover color
document.querySelectorAll('.result-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = 'rgba(201,168,76,0.3)';
    card.style.background = '#f0ebe1';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '';
    card.style.background = '';
  });
});

// Form submit
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-form .form-input');
    let filled = true;
    inputs.forEach(input => {
      if (!input.value.trim()) filled = false;
    });
    if (filled) {
      submitBtn.textContent = '✓ Call Booked! We will contact you soon.';
      submitBtn.style.background = '#22c55e';
      submitBtn.style.color = 'white';
      setTimeout(() => {
        submitBtn.textContent = 'Book Free Strategy Call →';
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        inputs.forEach(i => i.value = '');
      }, 3000);
    } else {
      submitBtn.textContent = 'Please fill all fields!';
      submitBtn.style.background = '#ef4444';
      submitBtn.style.color = 'white';
      setTimeout(() => {
        submitBtn.textContent = 'Book Free Strategy Call →';
        submitBtn.style.background = '';
        submitBtn.style.color = '';
      }, 2000);
    }
  });
}

// Parallax hero bg text
const heroBefore = document.querySelector('.hero');
window.addEventListener('scroll', () => {
  if (heroBefore) {
    heroBefore.style.backgroundPositionY = `${window.scrollY * 0.3}px`;
  }
});

// Smooth number ticker on page load for stats
window.addEventListener('load', () => {
  counters.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      const original = el.textContent;
      const num = parseInt(original);
      if (!isNaN(num)) {
        let count = 0;
        const suffix = original.replace(/[0-9]/g, '');
        const increment = Math.ceil(num / 50);
        const timer = setInterval(() => {
          count += increment;
          if (count >= num) {
            count = num;
            clearInterval(timer);
          }
          el.textContent = count + suffix;
        }, 35);
      }
    }
  });
});