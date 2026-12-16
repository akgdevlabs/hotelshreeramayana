document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. DATA FOR ROOMS & FACILITIES (MULTIPLE IMAGES EACH)
     ========================================================= */
  const CATALOG = {
    'moti-suite': {
      type: 'room',
      bookingValue: 'Hotel Ramayana Suite',
      eyebrow: 'Signature Stay · From ₹4,900 per night',
      title: 'The Hotel Ramayana Suite',
      price: 'From ₹4,900 per night',
      description: 'A spacious suite with a separate sitting area, a king bed, and views across Ambikapur. Ideal for slow mornings and longer stays.',
      details: ['King bed', 'Separate sitting room', 'Breakfast included', 'High-speed Wi-Fi', 'City view', '52 m²'],
      images: [
        'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=78'
      ]
    },
    'garden-deluxe': {
      type: 'room',
      bookingValue: 'Garden Deluxe',
      eyebrow: 'Most Loved · From ₹3,600 per night',
      title: 'Garden Deluxe',
      price: 'From ₹3,600 per night',
      description: 'A bright, generous room with a king bed and calming garden-facing views. Everything you need, beautifully considered.',
      details: ['King bed', 'Garden-facing', 'Rain shower', 'Daily breakfast', '34 m²', 'Work desk'],
      images: [
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=78'
      ]
    },
    'classic-room': {
      type: 'room',
      bookingValue: 'Classic Room',
      eyebrow: 'Easy City Stay · From ₹2,800 per night',
      title: 'Classic Room',
      price: 'From ₹2,800 per night',
      description: 'A comfortable, polished room made for easy city breaks, with a queen bed, high-speed Wi-Fi, and a generous work desk.',
      details: ['Queen bed', 'Work desk', 'Rain shower', 'High-speed Wi-Fi', '26 m²', 'City access'],
      images: [
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=78'
      ]
    },
    'swimming-pool': {
      type: 'facility',
      bookingValue: 'Swimming Pool',
      eyebrow: 'Facility Booking · Open 6am — 9pm',
      title: 'Swimming Pool',
      price: 'Complimentary for in-house guests · Day pass ₹500',
      description: 'An open-air pool with a sun deck, loungers, and a shallow section that keeps the little ones happy. Towels and lifeguard on duty.',
      details: ['Outdoor pool', 'Sun deck & loungers', 'Towels provided', 'Shallow kids section', 'Open 6am — 9pm', 'Lifeguard on duty'],
      images: [
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=78'
      ]
    },
    'rooftop-cafe': {
      type: 'facility',
      bookingValue: 'Rooftop Cafe',
      eyebrow: 'Facility Booking · 5pm — 11pm',
      title: 'Rooftop Café',
      price: 'Table reservation · Live music & skyline views',
      description: 'Skyline views, cold coffee and warm conversations. Our rooftop is where the city slows down with you.',
      details: ['Skyline view', 'Live music evenings', 'Late night bites', 'Open 5pm — 11pm', 'Private cabanas', 'Mocktails & coffee'],
      images: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=78'
      ]
    },
    'banquet-halls': {
      type: 'facility',
      bookingValue: 'Banquet Hall',
      eyebrow: 'Facility Booking · Up to 300 guests',
      title: 'Banquet Halls',
      price: '3 flexible halls · In-house catering & décor',
      description: 'Weddings, receptions, conferences and birthdays — three flexible halls with in-house catering, sound and décor support.',
      details: ['Up to 300 guests', '3 flexible halls', 'In-house catering', 'AV & sound system', 'Valet parking', 'Custom décor'],
      images: [
        'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=78',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=78'
      ]
    }
  };

  /* =========================================================
     2. ELEMENTS & STATE
     ========================================================= */
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const revealItems = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count]');
  const slides = document.querySelectorAll('.hero-slide');
  const slideDots = document.querySelectorAll('.slide-dot');

  const detailScreen = document.querySelector('#detail-screen');
  const detailMainImage = document.querySelector('#detail-main-image');
  const detailCounter = document.querySelector('#detail-counter');
  const detailThumbs = document.querySelector('#detail-thumbs');
  const detailEyebrow = document.querySelector('#detail-eyebrow');
  const detailTitle = document.querySelector('#detail-title');
  const detailDesc = document.querySelector('#detail-desc');
  const detailPrice = document.querySelector('#detail-price');
  const detailList = document.querySelector('#detail-list');
  const detailBookBtn = document.querySelector('#detail-book-btn');

  const bookingModal = document.querySelector('#booking-modal');
  const bookingTypeSelect = document.querySelector('#booking-type');
  const bookingPreviewTitle = document.querySelector('#booking-preview-title');
  const bookingPreviewImage = document.querySelector('#booking-preview-image');
  const bookingPreviewDesc = document.querySelector('#booking-preview-desc');
  const bookingModalForm = document.querySelector('#booking-modal-form');
  const bookingSuccess = document.querySelector('#booking-success');
  const arrivalLabel = document.querySelector('#arrival-label');
  const departureField = document.querySelector('#departure-field');

  const feedbackForm = document.querySelector('#feedback-form');
  const feedbackSuccess = document.querySelector('#feedback-success');
  const ratingStars = document.querySelectorAll('.rating-star');

  let currentDetailKey = 'moti-suite';
  let currentImageIndex = 0;
  let currentSlide = 0;
  let slideTimer;

  /* =========================================================
     3. MOBILE NAV & SMOOTH SCROLL
     ========================================================= */
  const closeMenu = () => {
    nav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('scroll', () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });

  /* =========================================================
     4. REVEAL & COUNTERS
     ========================================================= */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.count);
      let current = 0;
      const increment = Math.max(1, Math.ceil(target / 36));
      const tick = () => {
        current = Math.min(current + increment, target);
        counter.textContent = current;
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
      observer.unobserve(counter);
    });
  }, { threshold: 0.6 });

  counters.forEach((counter) => counterObserver.observe(counter));

  /* =========================================================
     5. HERO SLIDESHOW
     ========================================================= */
  const showSlide = (slideIndex) => {
    if (!slides.length) return;
    currentSlide = (slideIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => slide.classList.toggle('active', index === currentSlide));
    slideDots.forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
  };

  const restartSlideshow = () => {
    window.clearInterval(slideTimer);
    if (slides.length > 1) {
      slideTimer = window.setInterval(() => showSlide(currentSlide + 1), 6500);
    }
  };

  document.querySelectorAll('[data-slide-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      showSlide(currentSlide + (button.dataset.slideDirection === 'next' ? 1 : -1));
      restartSlideshow();
    });
  });

  slideDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slide));
      restartSlideshow();
    });
  });

  restartSlideshow();

  /* =========================================================
     6. TABS (ROOMS / DINING / GATHERINGS)
     ========================================================= */
  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
      const tabGroup = button.closest('.tab-panel-wrap');
      const targetId = button.dataset.tab;
      tabGroup.querySelectorAll('.tab-button').forEach((tab) => {
        tab.classList.toggle('active', tab === button);
        tab.setAttribute('aria-selected', String(tab === button));
      });
      tabGroup.querySelectorAll('.tab-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });

  /* =========================================================
     7. FULL-SCREEN DETAIL VIEW (ROOMS + FACILITIES)
     ========================================================= */
  const renderDetailGallery = () => {
    const item = CATALOG[currentDetailKey];
    if (!item || !item.images.length) return;

    const total = item.images.length;
    currentImageIndex = (currentImageIndex + total) % total;
    const imgUrl = item.images[currentImageIndex];

    detailMainImage.style.backgroundImage = `url('${imgUrl}')`;
    detailCounter.textContent = `${currentImageIndex + 1} / ${total}`;

    detailThumbs.replaceChildren(
      ...item.images.map((url, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `gallery-thumb${idx === currentImageIndex ? ' active' : ''}`;
        btn.style.backgroundImage = `url('${url}')`;
        btn.setAttribute('aria-label', `Show photo ${idx + 1}`);
        btn.addEventListener('click', () => {
          currentImageIndex = idx;
          renderDetailGallery();
        });
        return btn;
      })
    );
  };

  const openDetailScreen = (key) => {
    const item = CATALOG[key];
    if (!item || !detailScreen) return;

    currentDetailKey = key;
    currentImageIndex = 0;

    detailEyebrow.textContent = item.eyebrow;
    detailTitle.textContent = item.title;
    detailDesc.textContent = item.description;
    detailPrice.textContent = item.price;

    detailList.replaceChildren(
      ...item.details.map((d) => {
        const span = document.createElement('span');
        span.textContent = d;
        return span;
      })
    );

    detailBookBtn.dataset.bookingKey = key;
    detailBookBtn.innerHTML = `Book ${item.title} <span class="btn-arrow">↗</span>`;

    renderDetailGallery();
    detailScreen.showModal();
  };

  // Clicking rooms or facility cards opens full-screen detail view
  document.querySelectorAll('[data-detail-key]').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      openDetailScreen(card.dataset.detailKey);
    });
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDetailScreen(card.dataset.detailKey);
      }
    });
  });

  document.querySelectorAll('[data-gallery]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.gallery === 'next' ? 1 : -1;
      currentImageIndex += dir;
      renderDetailGallery();
    });
  });

  document.querySelectorAll('[data-close-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      detailScreen?.close();
    });
  });

  /* =========================================================
     8. FULL-SCREEN BOOKING FORM (WITH PRESELECTION)
     ========================================================= */
  const updateBookingFormForItem = (key) => {
    const item = CATALOG[key] || CATALOG['moti-suite'];
    if (!item) return;

    // Select matching option in booking-type
    if (bookingTypeSelect) {
      const options = Array.from(bookingTypeSelect.options);
      const matched = options.find((opt) => opt.value === item.bookingValue);
      if (matched) bookingTypeSelect.value = matched.value;
    }

    if (bookingPreviewTitle) bookingPreviewTitle.textContent = item.title;
    if (bookingPreviewImage) bookingPreviewImage.style.backgroundImage = `url('${item.images[0]}')`;
    if (bookingPreviewDesc) bookingPreviewDesc.textContent = item.description;

    // For single-day facilities like pool/cafe/banquet, hide checkout field or make optional
    const isFacility = item.type === 'facility';
    if (departureField) {
      departureField.style.display = isFacility ? 'none' : 'flex';
    }
    if (arrivalLabel) {
      arrivalLabel.textContent = isFacility ? 'Booking Date *' : 'Check-in *';
    }
  };

  const openBookingModal = (key) => {
    if (!bookingModal) return;
    const chosenKey = key && CATALOG[key] ? key : (currentDetailKey || 'moti-suite');
    updateBookingFormForItem(chosenKey);
    bookingSuccess?.classList.remove('show');
    bookingModal.showModal();
  };

  // Any [data-open-booking] button opens the full-screen booking form
  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      const key = btn.dataset.bookingKey || btn.dataset.detailKey || null;
      if (detailScreen?.open) detailScreen.close();
      openBookingModal(key);
    });
  });

  // "Book this room / facility" button inside full-screen detail view
  detailBookBtn?.addEventListener('click', () => {
    const key = detailBookBtn.dataset.bookingKey || currentDetailKey;
    if (detailScreen?.open) detailScreen.close();
    openBookingModal(key);
  });

  // When user changes category inside booking form, update preview
  bookingTypeSelect?.addEventListener('change', () => {
    const foundKey = Object.keys(CATALOG).find(
      (k) => CATALOG[k].bookingValue === bookingTypeSelect.value
    );
    if (foundKey) updateBookingFormForItem(foundKey);
  });

  document.querySelectorAll('[data-close-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      bookingModal?.close();
    });
  });

  bookingModalForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    bookingSuccess?.classList.add('show');
    const selectedType = bookingTypeSelect?.value || 'Hotel Ramayana Stay';
    bookingSuccess.textContent = `✓ Booking confirmed for "${selectedType}"! Our team will contact you shortly on your phone number.`;
  });

  /* =========================================================
     9. REVIEWS / FEEDBACK FORM
     ========================================================= */
  ratingStars.forEach((star) => {
    star.addEventListener('click', () => {
      const selectedRating = Number(star.dataset.rating);
      ratingStars.forEach((item) => item.classList.toggle('selected', Number(item.dataset.rating) <= selectedRating));
    });
  });

  feedbackForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    feedbackSuccess?.classList.add('show');
    feedbackForm.reset();
    ratingStars.forEach((star) => star.classList.remove('selected'));
  });

  // Close dialogs on Escape
  [detailScreen, bookingModal].forEach((dlg) => {
    dlg?.addEventListener('cancel', () => {
      // default closes dialog
    });
  });
});