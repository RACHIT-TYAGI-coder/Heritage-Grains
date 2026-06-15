document.addEventListener('DOMContentLoaded', function () {
  hideLoader();
  initAOS();
  initNavbar();
  initNavigation();
  initThemeToggle();
  initMenuTabs();
  initGalleryFilter();
  initGalleryLightbox();
  initBookingForm();
  initTestimonialSlider();
  initNewsletterForm();
  initBackToTop();
  initStatsCounter();
  initParallax();
  initHeroSlideshow();
});

function hideLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 800);
  });
  setTimeout(() => loader.classList.add('hidden'), 2500);
}

function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: 'mobile'
    });
  }
}

function initNavbar() {
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });
}

function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navItems = navLinks.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.navbar')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'light';

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });
}

function initMenuTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuContents = document.querySelectorAll('.menu-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', function () {
      const tabName = this.getAttribute('data-tab');

      tabButtons.forEach(btn => btn.classList.remove('active'));
      menuContents.forEach(content => content.classList.remove('active'));

      this.classList.add('active');
      document.getElementById(tabName).classList.add('active');

      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });
}

function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const filter = this.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeSlide 0.4s ease';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item:not(.hidden)');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.querySelector('.lightbox-image');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  let visibleItems = [];
  let currentIndex = 0;

  function getVisibleItems() {
    return Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
  }

  function openLightbox(index) {
    visibleItems = getVisibleItems();
    currentIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateLightboxImage() {
    const item = visibleItems[currentIndex];
    if (!item) return;
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption span');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : img.alt;
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      visibleItems = getVisibleItems();
      currentIndex = visibleItems.indexOf(item);
      openLightbox(currentIndex);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxPrev.addEventListener('click', () => {
    visibleItems = getVisibleItems();
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxImage();
  });

  lightboxNext.addEventListener('click', () => {
    visibleItems = getVisibleItems();
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightboxImage();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
    if (e.key === 'Escape') closeLightbox();
  });
}

function initBookingForm() {
  const bookingForm = document.getElementById('bookingForm');
  const reservationMessage = document.getElementById('reservationMessage');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateBookingForm()) {
      setTimeout(() => {
        showMessage(reservationMessage, 'success', 'Reservation confirmed! We\'ll contact you shortly.');
        bookingForm.reset();
      }, 500);
    }
  });
}

function validateBookingForm() {
  const fields = ['name', 'email', 'phone', 'date', 'time', 'guests'];
  let isValid = true;

  fields.forEach(field => {
    const input = document.getElementById(field);
    const errorElement = document.getElementById(field + 'Error');
    const formGroup = input.parentElement;

    formGroup.classList.remove('error');
    errorElement.textContent = '';

    if (!input.value.trim()) {
      formGroup.classList.add('error');
      errorElement.textContent = 'This field is required';
      isValid = false;
    } else {
      if (field === 'email' && !isValidEmail(input.value)) {
        formGroup.classList.add('error');
        errorElement.textContent = 'Please enter a valid email';
        isValid = false;
      }
      if (field === 'phone' && !isValidPhone(input.value)) {
        formGroup.classList.add('error');
        errorElement.textContent = 'Please enter a valid phone number';
        isValid = false;
      }
      if (field === 'date') {
        const selectedDate = new Date(input.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
          formGroup.classList.add('error');
          errorElement.textContent = 'Please select a future date';
          isValid = false;
        }
      }
    }
  });

  return isValid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[\d\s()+-]{10,}$/.test(phone);
}

function initTestimonialSlider() {
  const slider = document.getElementById('testimonialsSlider');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');
  const cards = slider.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  let slidesPerView = 3;

  function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getMaxSlide() {
    slidesPerView = getSlidesPerView();
    return Math.max(0, cards.length - slidesPerView);
  }

  function createDots() {
    dotsContainer.innerHTML = '';
    const maxSlide = getMaxSlide();
    for (let i = 0; i <= maxSlide; i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === currentSlide ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateSlider() {
    slidesPerView = getSlidesPerView();
    const cardWidth = cards[0].offsetWidth + 24;
    slider.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

    dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function goToSlide(index) {
    currentSlide = Math.max(0, Math.min(index, getMaxSlide()));
    updateSlider();
  }

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  createDots();
  updateSlider();

  window.addEventListener('resize', () => {
    currentSlide = Math.min(currentSlide, getMaxSlide());
    createDots();
    updateSlider();
  });
}

function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const message = document.getElementById('newsletterMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value;
    if (isValidEmail(email)) {
      showMessage(message, 'success', 'Thank you for subscribing!');
      form.reset();
    } else {
      showMessage(message, 'error', 'Please enter a valid email address');
    }
  });
}

function initBackToTop() {
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.pageYOffset > 400);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(el => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCounter(el, target);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsBand = document.querySelector('.stats-band');
  if (statsBand) observer.observe(statsBand);
}

function animateCounter(element, target) {
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else element.textContent = target;
  }

  requestAnimationFrame(update);
}

function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax] .parallax-bg');

  window.addEventListener('scroll', () => {
    parallaxEls.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const speed = 0.3;
        const offset = (rect.top * speed);
        el.style.transform = `translateY(${offset}px)`;
      }
    });
  }, { passive: true });
}

function initHeroSlideshow() {
  const slideshow = document.getElementById('heroSlideshow');
  const dotsContainer = document.getElementById('heroDots');
  const thumbsContainer = document.getElementById('heroThumbnails');
  if (!slideshow) return;

  const slides = slideshow.querySelectorAll('.hero-slide');
  let current = 0;
  let intervalId;
  const INTERVAL = 5000;

  slides.forEach((slide, i) => {
    const img = slide.querySelector('img');

    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);

    const thumb = document.createElement('button');
    thumb.className = 'hero-thumb' + (i === 0 ? ' active' : '');
    thumb.setAttribute('aria-label', `View slide ${i + 1}`);
    const thumbImg = document.createElement('img');
    thumbImg.src = img.src.replace('w=1920', 'w=120').replace('h=1080', 'h=80');
    thumbImg.alt = '';
    thumb.appendChild(thumbImg);
    thumb.addEventListener('click', () => goToSlide(i));
    thumbsContainer.appendChild(thumb);
  });

  const dots = dotsContainer.querySelectorAll('.hero-dot');
  const thumbs = thumbsContainer.querySelectorAll('.hero-thumb');

  function goToSlide(index) {
    if (index === current) return;

    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    thumbs[current].classList.remove('active');

    current = index;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
    thumbs[current].classList.add('active');

    const newImg = slides[current].querySelector('img');
    newImg.style.animation = 'none';
    void newImg.offsetWidth;
    newImg.style.removeProperty('animation');

    resetInterval();
  }

  function nextSlide() {
    goToSlide((current + 1) % slides.length);
  }

  function resetInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(nextSlide, INTERVAL);
  }

  resetInterval();

  slideshow.addEventListener('mouseenter', () => clearInterval(intervalId));
  slideshow.addEventListener('mouseleave', resetInterval);
}

function showMessage(element, type, message) {
  element.textContent = message;
  element.className = type;
  setTimeout(() => {
    element.className = '';
    element.textContent = '';
  }, 5000);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});
