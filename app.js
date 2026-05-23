// Aura Brew Website Logic

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. NAVBAR SCROLL EFFECT & ACTIVE HIGHLIGHT
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Add scrolled class for glassmorphic transition
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlighting active nav links on scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });


  // ==========================================
  // 2. MOBILE RESPONSIVE HAMBURGER MENU
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksMenu = document.getElementById('nav-links');

  if (mobileToggle && navLinksMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinksMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinksMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinksMenu.classList.remove('active');
      });
    });
  }


  // ==========================================
  // 3. ADVANCED TAGLINE TYPEWRITER EFFECT
  // ==========================================
  const typedSpan = document.getElementById('typed-tagline');
  const taglines = [
    "Fresh Brewed Happiness",
    "Cozy Warm Conversations",
    "Artisanal Coffee Rituals",
    "Decadent Pastry Indulgence"
  ];
  let taglineIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    const currentTagline = taglines[taglineIndex];
    
    if (isDeleting) {
      // Erasing characters
      typedSpan.textContent = currentTagline.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40; // Erase faster
    } else {
      // Typing characters
      typedSpan.textContent = currentTagline.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100; // Normal typing speed
    }

    // Switch states
    if (!isDeleting && charIndex === currentTagline.length) {
      // Pause at full string
      typeSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      taglineIndex = (taglineIndex + 1) % taglines.length;
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
  }

  // Init typewriter
  if (typedSpan) {
    setTimeout(typeEffect, 1000);
  }


  // ==========================================
  // 4. THEME SWITCHING (Latte vs Espresso)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const iconDark = themeToggle.querySelector('.icon-dark');
  const iconLight = themeToggle.querySelector('.icon-light');

  // Load saved theme or default to Espresso (dark)
  const savedTheme = localStorage.getItem('aura-brew-theme') || 'espresso';
  if (savedTheme === 'latte') {
    document.body.classList.remove('theme-espresso');
    document.body.classList.add('theme-latte');
    iconDark.style.display = 'none';
    iconLight.style.display = 'block';
  }

  themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('theme-espresso')) {
      // Switch to Latte Cream (Light mode)
      document.body.classList.remove('theme-espresso');
      document.body.classList.add('theme-latte');
      iconDark.style.display = 'none';
      iconLight.style.display = 'block';
      localStorage.setItem('aura-brew-theme', 'latte');
    } else {
      // Switch to Espresso Roast (Dark mode)
      document.body.classList.remove('theme-latte');
      document.body.classList.add('theme-espresso');
      iconLight.style.display = 'none';
      iconDark.style.display = 'block';
      localStorage.setItem('aura-brew-theme', 'espresso');
    }
  });


  // ==========================================
  // 5. SCROLL REVEAL (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ==========================================
  // 6. MENU FILTER LOGIC WITH ANIMATION
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active state for tab buttons
      tabButtons.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      menuCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Custom micro-animation for transitions
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(10px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'flex';
            // Allow CSS to render display before fading in
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1) translateY(0)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300); // Matches styling transition speed
      });
    });
  });


  // ==========================================
  // 7. SEAT VISUALIZER & RESERVATION SYNC
  // ==========================================
  const seatNodes = document.querySelectorAll('.seat-node');
  const zoneSelect = document.getElementById('zone');

  if (seatNodes && zoneSelect) {
    // When clicking a layout node, update the select option
    seatNodes.forEach(node => {
      node.addEventListener('click', () => {
        seatNodes.forEach(s => s.classList.remove('active'));
        node.classList.add('active');
        
        const zoneVal = node.getAttribute('data-zone');
        zoneSelect.value = zoneVal;
      });
    });

    // When changing the dropdown, highlight the corresponding layout node
    zoneSelect.addEventListener('change', () => {
      const selectedZone = zoneSelect.value;
      seatNodes.forEach(node => {
        if (node.getAttribute('data-zone') === selectedZone) {
          node.classList.add('active');
        } else {
          node.classList.remove('active');
        }
      });
    });
  }


  // ==========================================
  // 8. TESTIMONIAL SLIDER LOGIC
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Handle bounds
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000);
  }

  function stopAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentSlide - 1);
      startAutoplay();
    });

    nextBtn.addEventListener('click', () => {
      showSlide(currentSlide + 1);
      startAutoplay();
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        startAutoplay();
      });
    });

    // Start on load
    startAutoplay();
  }


  // ==========================================
  // 9. RESERVATION FORM SUBMIT & SUCCESS MODAL
  // ==========================================
  const reservationForm = document.getElementById('reservation-form');
  const modal = document.getElementById('confirmation-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBtnOk = document.getElementById('modal-btn-ok');
  
  // Modal Fields
  const resNameSpan = document.getElementById('modal-res-name');
  const resDateTimeSpan = document.getElementById('modal-res-datetime');
  const resGuestsSpan = document.getElementById('modal-res-guests');
  const resZoneSpan = document.getElementById('modal-res-zone');

  // Min Date limitation (cannot book past dates)
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  if (reservationForm && modal) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect data
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;
      const guests = document.getElementById('guests').value;
      const zone = document.getElementById('zone').value;

      // Update Modal
      resNameSpan.textContent = name;
      resDateTimeSpan.textContent = `${date} @ ${time}`;
      resGuestsSpan.textContent = guests === '1' ? '1 Person' : `${guests} People`;
      resZoneSpan.textContent = zone;

      // Open Modal
      modal.classList.add('active');

      // Save mockup to local storage
      const bookings = JSON.parse(localStorage.getItem('aura-bookings') || '[]');
      bookings.push({ name, email, date, time, guests, zone, timestamp: new Date() });
      localStorage.setItem('aura-bookings', JSON.stringify(bookings));

      // Reset form
      reservationForm.reset();
      
      // Default dates again
      if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
      }
      
      // Reset seat highlight to default Cozy Fireplace Lounge
      seatNodes.forEach(node => {
        if (node.getAttribute('data-zone') === 'Cozy Fireplace Lounge') {
          node.classList.add('active');
        } else {
          node.classList.remove('active');
        }
      });
    });

    // Close Modal actions
    const closeModalFn = () => {
      modal.classList.remove('active');
    };

    modalClose.addEventListener('click', closeModalFn);
    modalBtnOk.addEventListener('click', closeModalFn);
    
    // Close modal clicking outside content card
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModalFn();
      }
    });
  }

});
