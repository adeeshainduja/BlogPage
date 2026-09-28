/**
 * ========================================================
 * STONE & CHALK - CLIENT INTERACTION SCRIPT
 * Vanilla JavaScript implementation for Homepage
 * ========================================================
 */

// ========================================================
// IMAGE PATHS & CENTRALIZED CONFIGURATION OBJECT
// Keep image paths easy to edit:
// assets/images/hero/startup.png
// assets/images/hero/scaleup.png
// assets/images/hero/corporate.png
// assets/images/hero/government.png
// ========================================================
const siteImages = {
  // Hero section image paths
  hero: {
    startup: "assets/images/hero/startup.png",
    scaleup: "assets/images/hero/scaleup.png",
    corporate: "assets/images/hero/corporate.png",
    government: "assets/images/hero/government.png",
    startups: "assets/images/hero/startup.png",
    scaleups: "assets/images/hero/scaleup.png",
    corporates: "assets/images/hero/corporate.png",
    bgGrain: "assets/images/hero/bg-grain.png"
  },
  sections: {
    videoBorder: "assets/images/sections/video-border.svg",
    textureFade: "assets/images/sections/texture-fade.webp",
    residentPaul: "assets/images/sections/resident-paul.webp",
    drawingPeople: "assets/images/sections/drawing-people.svg",
    residentAnna: "assets/images/sections/resident-anna.webp",
    drawingSatelite: "assets/images/sections/drawing-satelite.svg",
    pinkBg: "assets/images/sections/pink-bg.jpg",
    cyanBg: "assets/images/sections/cyan-bg.jpg",
    wwpBg: "assets/images/sections/wwp-bg.jpg",
    lankyArrow: "assets/images/sections/lanky-arrow.svg",
    borderButtonWwp: "assets/images/sections/border-button-wwp.svg",
    bgButtonWwp: "assets/images/sections/bg-button-wwp.svg"
  },
  services: {
    residency: "assets/images/sections/services-residency.jpg",
    investment: "assets/images/sections/services-investment.jpg",
    mentorship: "assets/images/sections/services-mentorship.jpg",
    events: "assets/images/sections/services-events.jpg",
    cyber: "assets/images/sections/services-cyber.jpg"
  },
  whereWePlay: {
    fintech: "assets/images/cards/play-fintech.jpg",
    ai: "assets/images/cards/play-ai.jpg",
    space: "assets/images/cards/play-space.jpg",
    quantum: "assets/images/cards/play-quantum.jpg",
    proptech: "assets/images/cards/play-proptech.jpg",
    cybersecurity: "assets/images/cards/play-cybersecurity.jpg",
    climatetech: "assets/images/cards/play-climatetech.jpg",
    web3: "assets/images/cards/play-web3.jpg",
    agtech: "assets/images/cards/play-agtech.jpg",
    healthtech: "assets/images/cards/play-healthtech.jpg",
    defencetech: "assets/images/cards/play-defencetech.jpg",
    arvr: "assets/images/cards/play-arvr.jpg"
  },
  articles: {
    arlula: "assets/images/cards/article-arlula.jpg",
    ebottli: "assets/images/cards/article-ebottli.jpg",
    littlepay: "assets/images/cards/article-littlepay.jpg",
    ioenergy: "assets/images/cards/article-ioenergy.jpg",
    marketGap: "assets/images/cards/article-market-gap.jpg",
    payingCustomers: "assets/images/cards/article-paying-customers.jpg",
    bgPurple: "assets/images/cards/news-bg-purple.jpg",
    bgYellow: "assets/images/cards/news-bg-yellow.jpg",
    bgPink: "assets/images/cards/news-bg-pink.jpg",
    bgBlue: "assets/images/cards/news-bg-blue.jpg",
    bgDarkblue: "assets/images/cards/news-bg-darkblue.jpg",
    bgGreen: "assets/images/cards/news-bg-green.jpg"
  },
  logos: {
    main: "assets/images/logos/logo.svg",
    white: "assets/images/logos/logo-white.svg"
  },
  icons: {
    statHubs: "assets/images/icons/stat-hubs.svg",
    statCommunity: "assets/images/icons/stat-community.svg",
    statCapital: "assets/images/icons/stat-capital.svg",
    statExports: "assets/images/icons/stat-exports.svg",
    chalkbutton: "assets/images/icons/chalkbutton.svg",
    chalkbuttonBlue: "assets/images/icons/chalkbutton-blue.svg",
    arrowUp: "assets/images/icons/arrow-up.svg",
    arrowDown: "assets/images/icons/arrow-down.svg",
    drawingInput: "assets/images/icons/drawing-input.svg",
    menuPerson: "assets/images/icons/menu-person.webp",
    underline: "assets/images/icons/underline.svg"
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // ========================================================
  // 2. TOP HEADER NAVIGATION (ACTIVE STATE & MOBILE TOGGLE)
  // ========================================================
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  if (mobileToggle && primaryNav) {
    const toggleNav = () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    };

    mobileToggle.addEventListener('click', toggleNav);

    // Close when clicking nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (primaryNav.classList.contains('is-open')) {
          primaryNav.classList.remove('is-open');
          mobileToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        primaryNav.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active Section Highlighting on Scroll
  const pageSections = document.querySelectorAll('section[id]');
  if (navLinks.length > 0 && pageSections.length > 0) {
    const updateActiveNav = () => {
      const scrollPos = window.scrollY + 85;
      pageSections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // ========================================================
  // HERO SECTION: ROTATING AUDIENCE SLIDER & CONTROLS
  // ========================================================
  if (!window.__heroSliderInitialized) {
    const heroWords = document.querySelectorAll('#hero-rotating-word .hero-word, #hero-rotating-word .rotating-word');
    const heroCards = document.querySelectorAll('#hero-image-stage .hero-image-card, .hero-image-stage .hero-image-card');
    const heroPrevBtn = document.getElementById('hero-prev-btn');
    const heroNextBtn = document.getElementById('hero-next-btn');
    const heroCtaBtn = document.getElementById('hero-cta-btn');

    let currentHeroIndex = 0;
    const totalHeroSlides = heroWords.length;
    let heroTimer = null;

    // Rotating audience data
    const heroLabels = [
      { title: 'Startups', cta: 'Learn more' },
      { title: 'Scaleups', cta: 'Learn more' },
      { title: 'Corporates', cta: 'Learn more' },
      { title: 'Government', cta: 'Learn more' }
    ];

    function updateHeroArrows(direction) {
      if (!heroPrevBtn || !heroNextBtn) return;
      if (direction === 'up' || direction === 'prev') {
        heroPrevBtn.classList.add('active-arrow');
        heroNextBtn.classList.remove('active-arrow');
      } else {
        heroNextBtn.classList.add('active-arrow');
        heroPrevBtn.classList.remove('active-arrow');
      }
    }

    function showHeroSlide(index, direction = 'next') {
      if (index === currentHeroIndex && heroWords[index].classList.contains('active')) return;

      updateHeroArrows(direction);

      // Previous active elements
      heroWords.forEach((word, i) => {
        if (i === currentHeroIndex) {
          word.classList.remove('active');
          word.classList.add('exit-up');
        } else {
          word.classList.remove('active', 'exit-up');
        }
      });

      heroCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
      });

      // Animate in target word
      setTimeout(() => {
        heroWords.forEach((word, i) => {
          if (i === index) {
            word.classList.remove('exit-up');
            word.classList.add('active');
          } else {
            word.classList.remove('exit-up');
          }
        });
      }, 50);

      currentHeroIndex = index;

      if (heroCtaBtn && heroLabels[index]) {
        heroCtaBtn.setAttribute('aria-label', `Learn more about ${heroLabels[index].title}`);
      }
    }

    function nextHero() {
      const nextIdx = (currentHeroIndex + 1) % totalHeroSlides;
      showHeroSlide(nextIdx, 'next');
    }

    function prevHero() {
      const prevIdx = (currentHeroIndex - 1 + totalHeroSlides) % totalHeroSlides;
      showHeroSlide(prevIdx, 'prev');
    }

    if (heroNextBtn) heroNextBtn.addEventListener('click', () => { resetHeroTimer(); nextHero(); });
    if (heroPrevBtn) heroPrevBtn.addEventListener('click', () => { resetHeroTimer(); prevHero(); });

    function startHeroTimer() {
      heroTimer = setInterval(nextHero, 5000);
    }

    function resetHeroTimer() {
      if (heroTimer) clearInterval(heroTimer);
      startHeroTimer();
    }

    startHeroTimer();

    // Pause on hover
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.addEventListener('mouseenter', () => clearInterval(heroTimer));
      heroSection.addEventListener('mouseleave', () => resetHeroTimer());
    }
  }

  // ========================================================
  // 4. SECTION 2: VIDEO PANEL INTERACTION
  // ========================================================
  const videoToggleBtn = document.getElementById('video-play-toggle');
  const communityVideo = document.getElementById('community-loop-video');

  if (videoToggleBtn && communityVideo) {
    const handleVideoToggle = () => {
      if (communityVideo.paused) {
        communityVideo.play();
        videoToggleBtn.classList.add('playing');
      } else {
        communityVideo.pause();
        videoToggleBtn.classList.remove('playing');
      }
    };

    videoToggleBtn.addEventListener('click', handleVideoToggle);
    videoToggleBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleVideoToggle();
      }
    });

    // Check initial state
    if (!communityVideo.paused) {
      videoToggleBtn.classList.add('playing');
    }
  }

  // ========================================================
  // 5. SECTION 3: STATISTICS NUMBER ANIMATION ON SCROLL
  // ========================================================
  const statsSection = document.getElementById('stats');
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;

    // Integer counters
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 1800; // ms
      const startTime = performance.now();

      function updateNumber(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeProgress * target);

        counter.textContent = currentVal.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          counter.textContent = target.toLocaleString();
        }
      }

      requestAnimationFrame(updateNumber);
    });

    // Float counter (e.g. 4.5)
    const floatCounters = document.querySelectorAll('.counter-float');
    floatCounters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 1800;
      const startTime = performance.now();

      function updateFloat(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = (easeProgress * target).toFixed(1);

        counter.textContent = currentVal;

        if (progress < 1) {
          requestAnimationFrame(updateFloat);
        } else {
          counter.textContent = target.toFixed(1);
        }
      }

      requestAnimationFrame(updateFloat);
    });
  }

  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    observer.observe(statsSection);
  } else {
    animateCounters();
  }

  // ========================================================
  // 6. SECTION 5: YOUR SERVICES CAROUSEL (SDKTECHOLDING)
  // ========================================================
  const serviceWords = document.querySelectorAll(
    '#services-title-wrapper .service-title-item, #services-rotating-word .rotating-word'
  );
  const serviceDescs = document.querySelectorAll(
    '.services-descriptions-wrap .service-desc-item'
  );
  const serviceCards = document.querySelectorAll(
    '.services-image-stage .service-image-card, .services-image-col .service-image-card'
  );
  const servicePrevBtn = document.getElementById('services-prev-btn');
  const serviceNextBtn = document.getElementById('services-next-btn');

  let currentServiceIndex = 0;
  const totalServiceSlides = serviceWords.length;
  let serviceTimer = null;

  function showServiceSlide(index) {
    if (index === currentServiceIndex && serviceWords[index] && serviceWords[index].classList.contains('active')) return;

    // Titles
    serviceWords.forEach((word, i) => {
      if (i === currentServiceIndex) {
        word.classList.remove('active');
        word.classList.add('exit-up');
        setTimeout(() => {
          word.classList.remove('exit-up');
        }, 450);
      } else {
        word.classList.remove('active', 'exit-up');
      }
    });

    // Images
    serviceCards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });

    // Descriptions
    serviceDescs.forEach((desc, i) => {
      desc.classList.toggle('active', i === index);
    });

    setTimeout(() => {
      serviceWords.forEach((word, i) => {
        if (i === index) {
          word.classList.remove('exit-up');
          word.classList.add('active');
        } else {
          word.classList.remove('exit-up');
        }
      });
    }, 50);

    currentServiceIndex = index;
  }

  function nextService() {
    if (totalServiceSlides === 0) return;
    const nextIdx = (currentServiceIndex + 1) % totalServiceSlides;
    showServiceSlide(nextIdx);
  }

  function prevService() {
    if (totalServiceSlides === 0) return;
    const prevIdx = (currentServiceIndex - 1 + totalServiceSlides) % totalServiceSlides;
    showServiceSlide(prevIdx);
  }

  if (serviceNextBtn) serviceNextBtn.addEventListener('click', () => { resetServiceTimer(); nextService(); });
  if (servicePrevBtn) servicePrevBtn.addEventListener('click', () => { resetServiceTimer(); prevService(); });

  function startServiceTimer() {
    if (totalServiceSlides > 0) {
      serviceTimer = setInterval(nextService, 6000);
    }
  }

  function resetServiceTimer() {
    if (serviceTimer) clearInterval(serviceTimer);
    startServiceTimer();
  }

  startServiceTimer();

  const servicesSection = document.getElementById('services');
  if (servicesSection) {
    servicesSection.addEventListener('mouseenter', () => clearInterval(serviceTimer));
    servicesSection.addEventListener('mouseleave', () => resetServiceTimer());
  }

  // ========================================================
  // 7. SECTION 6: WHERE WE PLAY (12 TECH SECTORS)
  // ========================================================
  const wwpButtons = document.querySelectorAll('.wwp-button-grid .wwp-pill-btn');
  const wwpSlides = document.querySelectorAll('.wwp-slide-stage .wwp-slide-item');
  const wwpSelect = document.getElementById('wwp-mobile-select');

  function selectWwpSector(index) {
    const idx = parseInt(index, 10);

    // Update buttons
    wwpButtons.forEach((btn, i) => {
      const isActive = i === idx;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // Update slides
    wwpSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
    });

    // Sync mobile select
    if (wwpSelect && wwpSelect.value !== String(idx)) {
      wwpSelect.value = String(idx);
    }
  }

  wwpButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-index');
      selectWwpSector(idx);
    });
  });

  if (wwpSelect) {
    wwpSelect.addEventListener('change', (e) => {
      selectWwpSector(e.target.value);
    });
  }

  // ========================================================
  // 8. EDITORIAL CATALOG FILTERING (PRODUCTS, SERVICES, SOLUTIONS)
  // Exact Visual & Functional Behavior for Stone & Chalk Style Pages
  // ========================================================
  const filterBtns = document.querySelectorAll('.editorial-filter-grid button, .brush-button.filter-brush-btn, .editorial-brush-btn, .editorial-filter-btn');
  const catalogItems = document.querySelectorAll('.editorial-card, .editorial-item');

  if (catalogItems.length > 0 && filterBtns.length > 0) {
    let currentFilter = 'all';

    function filterCatalog(targetFilter) {
      currentFilter = targetFilter;

      catalogItems.forEach(item => {
        const rawCategories = item.getAttribute('data-categories') || '';
        const cats = rawCategories.split(/[\s,]+/).map(c => c.trim().toLowerCase());
        const matches = (currentFilter === 'all' || cats.includes(currentFilter.toLowerCase()));

        if (matches) {
          item.classList.remove('is-hidden');
          item.classList.remove('hidden');
          item.style.display = '';
          requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(10px)';
          setTimeout(() => {
            const currentCats = (item.getAttribute('data-categories') || '').split(/[\s,]+/).map(c => c.trim().toLowerCase());
            if (currentFilter !== 'all' && !currentCats.includes(currentFilter.toLowerCase())) {
              item.classList.add('is-hidden');
              item.classList.add('hidden');
              item.style.display = 'none';
            }
          }, 220);
        }
      });
    }

    // Set initial smooth transition styles
    catalogItems.forEach(item => {
      item.style.transition = 'opacity 0.25s ease, transform 0.25s ease, box-shadow 0.35s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    });

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const category = btn.getAttribute('data-filter') || 'all';
        if (category === currentFilter) return;

        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.classList.remove('primary');
          b.setAttribute('aria-selected', 'false');
        });

        btn.classList.add('active');
        btn.classList.add('primary');
        btn.setAttribute('aria-selected', 'true');

        filterCatalog(category);
      });
    });
  }

  // ========================================================
  // 9. FOOTER BACK-TO-TOP BUTTON
  // ========================================================
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ========================================================
  // 10. EDITORIAL CONTACT PAGE: FAQ ACCORDION
  // ========================================================
  const faqTriggers = document.querySelectorAll('.faq-row-trigger, .faq-minimal-trigger, .faq-trigger');
  if (faqTriggers.length > 0) {
    faqTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-row-item, .faq-minimal-item, .contact-faq-item');
        if (!item) return;

        const isActive = item.classList.contains('is-active');
        const panel = item.querySelector('.faq-row-panel, .faq-minimal-panel, .faq-panel');

        // Toggle state
        if (isActive) {
          item.classList.remove('is-active');
          trigger.setAttribute('aria-expanded', 'false');
          if (panel) panel.style.maxHeight = null;
        } else {
          item.classList.add('is-active');
          trigger.setAttribute('aria-expanded', 'true');
          if (panel) {
            panel.style.maxHeight = panel.scrollHeight + 40 + 'px';
          }
        }
      });
    });
  }

  // ========================================================
  // 11. EDITORIAL CONTACT PAGE: ENQUIRY ROWS TO FORM SYNC
  // ========================================================
  const enquiryRows = document.querySelectorAll('.enquiry-row[data-service]');
  const serviceSelect = document.getElementById('service-type');
  if (enquiryRows.length > 0 && serviceSelect) {
    enquiryRows.forEach(row => {
      row.addEventListener('click', () => {
        const serviceVal = row.getAttribute('data-service');
        if (serviceVal) {
          serviceSelect.value = serviceVal;
        }
      });
    });
  }

  // ========================================================
  // 12. EDITORIAL CONTACT PAGE: FORM HANDLER
  // ========================================================
  const contactForm = document.getElementById('editorial-contact-form');
  const formFeedback = document.getElementById('form-feedback-message');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic client-side validation check
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      // Display polite success confirmation
      formFeedback.style.display = 'block';
      formFeedback.textContent = "Thank you for reaching out! Your message has been received. Our team will get back to you shortly.";

      contactForm.reset();

      // Scroll smoothly to confirmation message if needed
      formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

});

// ========================================================
// CENTRALIZED DKS CATALOG DATA STRUCTURES
// ========================================================
window.dksCatalog = {
  products: [
    {
      id: "tryonnn-ai",
      title: "TRYONNN AI",
      category: "AI Product",
      categories: ["ai-products", "industry-solutions"],
      description: "AI-powered virtual try-on technology designed to create engaging digital shopping experiences.",
      image: "assets/images/products/tryonnn-ai.jpg"
    },
    {
      id: "voxy-ai",
      title: "VOXY AI Agent",
      category: "AI Assistant",
      categories: ["ai-products", "automation", "productivity"],
      description: "An AI-powered conversational agent designed to help businesses automate customer interactions and support.",
      image: "assets/images/products/voxy-ai.jpg"
    },
    {
      id: "getmore",
      title: "GETMORE",
      category: "Business Platform",
      categories: ["business-software", "mobile-apps"],
      description: "A digital platform designed to help businesses improve customer engagement, growth and operational efficiency.",
      image: "assets/images/products/getmore.jpg"
    },
    {
      id: "qpesto",
      title: "QPESTO",
      category: "Business Software",
      categories: ["business-software", "enterprise", "productivity", "industry-solutions"],
      description: "A technology solution designed to support streamlined business operations through modern digital workflows.",
      image: "assets/images/products/qpesto.jpg"
    },
    {
      id: "project-kango",
      title: "PROJECT KANGO",
      category: "Digital Platform",
      categories: ["mobile-apps", "industry-solutions"],
      description: "A technology platform built to support modern digital experiences and business processes.",
      image: "assets/images/products/project-kango.jpg"
    },
    {
      id: "qcleaner",
      title: "QCLEANER CRM",
      category: "CRM",
      categories: ["crm", "automation", "business-software"],
      description: "A customer relationship management solution designed to organize customer information, workflows and business interactions.",
      image: "assets/images/products/qcleaner.jpg"
    },
    {
      id: "attendpro",
      title: "ATTENDPRO",
      category: "Business Software",
      categories: ["business-software", "enterprise", "productivity"],
      description: "A digital attendance and workforce management solution for organizations.",
      image: "assets/images/products/attendpro.jpg"
    },
    {
      id: "police-pos",
      title: "SRI LANKA POLICE POS",
      category: "Enterprise Solution",
      categories: ["enterprise", "industry-solutions"],
      description: "A point-of-sale and operational software solution developed for organizational use.",
      image: "assets/images/products/police-pos.jpg"
    }
  ],
  services: [
    {
      id: "ai-automation",
      title: "AI Automation",
      category: "AI & Automation",
      categories: ["ai-automation", "enterprise"],
      description: "Automate repetitive business workflows and connect intelligent AI capabilities with real business processes.",
      image: "assets/images/services/ai-automation.jpg"
    },
    {
      id: "mobile-development",
      title: "Mobile App Development",
      category: "Software Development",
      categories: ["software-development", "mobile"],
      description: "Design and develop modern mobile applications focused on usability, performance and business value.",
      image: "assets/images/services/mobile-development.jpg"
    },
    {
      id: "custom-ai-assistants",
      title: "Custom AI Assistants",
      category: "AI Solutions",
      categories: ["ai-automation", "software-development"],
      description: "Build intelligent AI assistants that help businesses automate communication, information retrieval and customer support.",
      image: "assets/images/services/custom-ai-assistants.jpg"
    },
    {
      id: "web-development",
      title: "Web Development",
      category: "Software Development",
      categories: ["software-development", "web"],
      description: "Build modern, responsive and scalable web applications tailored to specific business requirements.",
      image: "assets/images/services/web-development.jpg"
    },
    {
      id: "enterprise-software",
      title: "Enterprise Software",
      category: "Enterprise",
      categories: ["enterprise", "software-development"],
      description: "Develop scalable software platforms that support complex business operations and organizational workflows.",
      image: "assets/images/services/enterprise-software.jpg"
    },
    {
      id: "social-marketing",
      title: "Social Marketing",
      category: "Marketing",
      categories: ["marketing", "creative"],
      description: "Create digital marketing experiences that help businesses strengthen their online presence and customer engagement.",
      image: "assets/images/services/social-marketing.jpg"
    },
    {
      id: "graphic-photography",
      title: "Graphic & Photography",
      category: "Creative",
      categories: ["creative", "marketing"],
      description: "Professional creative services for branding, visual communication, photography and digital content.",
      image: "assets/images/services/graphic-photography.jpg"
    },
    {
      id: "bpo-kpo",
      title: "BPO / KPO Services",
      category: "Business Services",
      categories: ["bpo-kpo", "enterprise"],
      description: "Technology-enabled business process and knowledge process services designed to support growing organizations.",
      image: "assets/images/services/bpo-kpo-services.jpg"
    }
  ],
  solutions: [
    {
      id: "sol-ai-automation",
      title: "AI & Automation",
      category: "AI Solutions",
      categories: ["ai-automation", "enterprise"],
      description: "Intelligent automation solutions that help businesses reduce repetitive work and improve operational efficiency.",
      image: "assets/images/solutions/ai-automation.jpg"
    },
    {
      id: "sol-business-software",
      title: "Business Software",
      category: "Business Solutions",
      categories: ["business-software", "enterprise"],
      description: "Purpose-built software solutions designed around real business processes and operational requirements.",
      image: "assets/images/solutions/business-software.jpg"
    },
    {
      id: "sol-enterprise",
      title: "Enterprise Solutions",
      category: "Enterprise",
      categories: ["enterprise", "business-software"],
      description: "Scalable technology solutions for organizations with complex workflows, users, data and operational requirements.",
      image: "assets/images/solutions/enterprise-solutions.jpg"
    },
    {
      id: "sol-digital-products",
      title: "Digital Products",
      category: "Digital",
      categories: ["digital-products", "web", "mobile"],
      description: "Modern digital products that combine thoughtful user experiences with reliable technology.",
      image: "assets/images/solutions/digital-products.jpg"
    },
    {
      id: "sol-web-applications",
      title: "Web Applications",
      category: "Web",
      categories: ["web", "digital-products"],
      description: "Scalable web applications designed to support business operations, customer experiences and digital services.",
      image: "assets/images/solutions/web-applications.jpg"
    },
    {
      id: "sol-mobile-applications",
      title: "Mobile Applications",
      category: "Mobile",
      categories: ["mobile", "digital-products"],
      description: "Modern mobile experiences designed around usability, performance and real-world business needs.",
      image: "assets/images/solutions/mobile-applications.jpg"
    },
    {
      id: "sol-custom-software",
      title: "Custom Software",
      category: "Software",
      categories: ["custom-software", "enterprise"],
      description: "Custom-built software solutions designed specifically around unique business requirements.",
      image: "assets/images/solutions/custom-software.jpg"
    }
  ]
};



/**
 * sdktecholding - Interactive Scripts (js/script.js)
 * High-performance, vanilla JavaScript powering all dynamic modules across all pages.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Sticky Navigation & Scroll Spy
     ========================================================================== */
  const siteHeader = document.getElementById('site-header');
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile drawer toggle
  if (mobileNavToggle && mobileDrawer) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileNavToggle.classList.toggle('is-active', isOpen);
      mobileNavToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close on clicking links
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileNavToggle.classList.remove('is-active');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        mobileDrawer.classList.remove('is-open');
        mobileNavToggle.classList.remove('is-active');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ==========================================================================
     2. Hero Audience Rotator (#hero)
     ========================================================================== */
  const rotatorWords = document.querySelectorAll('.hero-rotator-word');
  const heroSlideImgs = document.querySelectorAll('.hero-slide-img');
  const btnPrev = document.getElementById('hero-rotator-prev');
  const btnNext = document.getElementById('hero-rotator-next');
  const heroViewport = document.querySelector('.hero-rotator-viewport');

  if (rotatorWords.length > 0 && heroSlideImgs.length > 0) {
    let currentIndex = 0;
    const totalWords = rotatorWords.length;
    let rotatorInterval = null;

    function setHeroSlide(index, direction = 'next') {
      const prevIndex = currentIndex;
      currentIndex = (index + totalWords) % totalWords;

      rotatorWords.forEach((word, i) => {
        if (i === prevIndex) {
          word.classList.remove('active');
          word.classList.add(direction === 'next' ? 'exit-up' : '');
          setTimeout(() => word.classList.remove('exit-up'), 500);
        } else if (i === currentIndex) {
          word.classList.add('active');
        } else {
          word.classList.remove('active', 'exit-up');
        }
      });

      heroSlideImgs.forEach((img, i) => {
        img.classList.toggle('active', i === currentIndex);
      });
    }

    function startRotator() {
      stopRotator();
      rotatorInterval = setInterval(() => {
        setHeroSlide(currentIndex + 1, 'next');
      }, 5000);
    }

    function stopRotator() {
      if (rotatorInterval) {
        clearInterval(rotatorInterval);
        rotatorInterval = null;
      }
    }

    btnNext?.addEventListener('click', () => {
      setHeroSlide(currentIndex + 1, 'next');
      startRotator();
    });

    btnPrev?.addEventListener('click', () => {
      setHeroSlide(currentIndex - 1, 'prev');
      startRotator();
    });

    heroViewport?.addEventListener('mouseenter', stopRotator);
    heroViewport?.addEventListener('mouseleave', startRotator);

    startRotator();
  }

  /* ==========================================================================
     3. Video Showcase Play / Pause Toggle (#video-section)
     ========================================================================== */
  const videoControlBtn = document.getElementById('video-toggle-btn');
  const showcaseVideo = document.getElementById('showcase-video');

  if (videoControlBtn && showcaseVideo) {
    videoControlBtn.addEventListener('click', () => {
      if (showcaseVideo.paused) {
        showcaseVideo.play();
        videoControlBtn.setAttribute('title', 'Pause Video');
      } else {
        showcaseVideo.pause();
        videoControlBtn.setAttribute('title', 'Play Video');
      }
    });
  }

  /* ==========================================================================
     4. Key Stats Counter Animation (#stats)
     ========================================================================== */
  const statMetrics = document.querySelectorAll('.stat-metric[data-target]');
  if (statMetrics.length > 0) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10) || 0;
          const suffix = el.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 1600;
          const stepTime = Math.max(20, Math.floor(duration / target));

          const timer = setInterval(() => {
            count += Math.ceil(target / (duration / stepTime));
            if (count >= target) {
              el.textContent = target + suffix;
              clearInterval(timer);
            } else {
              el.textContent = count + suffix;
            }
          }, stepTime);

          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    statMetrics.forEach(m => statsObserver.observe(m));
  }

  /* ==========================================================================
     5. Services Interactive Rotator (#services)
     ========================================================================== */
  const serviceNavPills = document.querySelectorAll('.service-nav-pill');
  const serviceSlideImgs = document.querySelectorAll('.service-slide-img');

  if (serviceNavPills.length > 0 && serviceSlideImgs.length > 0) {
    let serviceIndex = 0;
    let serviceInterval = null;

    function activateService(index) {
      serviceIndex = index;
      serviceNavPills.forEach((pill, i) => pill.classList.toggle('active', i === index));
      serviceSlideImgs.forEach((img, i) => img.classList.toggle('active', i === index));
    }

    serviceNavPills.forEach((pill, index) => {
      pill.addEventListener('click', () => {
        activateService(index);
        startServiceTimer();
      });
    });

    function startServiceTimer() {
      clearInterval(serviceInterval);
      serviceInterval = setInterval(() => {
        const next = (serviceIndex + 1) % serviceNavPills.length;
        activateService(next);
      }, 6000);
    }

    startServiceTimer();
  }

  /* ==========================================================================
     6. Where We Play Sector Switcher (#where-we-play)
     ========================================================================== */
  const playPillBtns = document.querySelectorAll('.play-pill-btn');
  const playDisplayImg = document.getElementById('play-display-image');

  if (playPillBtns.length > 0 && playDisplayImg) {
    playPillBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        playPillBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const sectorImg = btn.getAttribute('data-img');
        if (sectorImg) {
          playDisplayImg.style.opacity = '0.3';
          setTimeout(() => {
            playDisplayImg.src = sectorImg;
            playDisplayImg.style.opacity = '1';
          }, 150);
        }
      });
    });
  }

  /* ==========================================================================
     7. Live Catalog Filter Engine (Products, Services, Solutions)
     ========================================================================== */
  const filterPills = document.querySelectorAll('.brush-pill[data-filter]');
  const catalogCards = document.querySelectorAll('.editorial-card');

  if (filterPills.length > 0 && catalogCards.length > 0) {
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        // Toggle active button state
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const filterValue = pill.getAttribute('data-filter')?.toLowerCase();

        catalogCards.forEach(card => {
          const cardCategories = card.getAttribute('data-categories')?.toLowerCase() || '';
          
          if (filterValue === 'all' || cardCategories.includes(filterValue)) {
            card.classList.remove('is-hidden');
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 60);
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  /* ==========================================================================
     8. Contact Enquiry Row Linker & Auto-Fill
     ========================================================================== */
  const enquiryRows = document.querySelectorAll('.enquiry-row-item[data-service]');
  const serviceTypeSelect = document.getElementById('service-type');
  const contactForm = document.getElementById('site-contact-form');
  const formFeedback = document.getElementById('form-feedback-message');

  if (enquiryRows.length > 0 && serviceTypeSelect) {
    enquiryRows.forEach(row => {
      row.addEventListener('click', () => {
        const targetService = row.getAttribute('data-service');
        if (targetService) {
          serviceTypeSelect.value = targetService;
          contactForm?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          serviceTypeSelect.focus();
        }
      });
    });
  }

  // Contact Form Submission Handler
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (contactForm.checkValidity()) {
        const firstName = document.getElementById('first-name')?.value || 'Friend';
        formFeedback.textContent = `Thank you, ${firstName}! Your enquiry has been received. A senior technology specialist from sdktecholding will connect with you within 24 hours.`;
        formFeedback.className = 'form-feedback success';
        contactForm.reset();
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ==========================================================================
     9. FAQ Accordion Expansion
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');

    trigger?.addEventListener('click', () => {
      const isActive = item.classList.contains('is-active');

      // Close other accordions
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('is-active');
          const otherPanel = other.querySelector('.faq-panel');
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });

      // Toggle current
      if (isActive) {
        item.classList.remove('is-active');
        if (panel) panel.style.maxHeight = null;
      } else {
        item.classList.add('is-active');
        if (panel) panel.style.maxHeight = (panel.scrollHeight + 30) + 'px';
      }
    });
  });

  /* ==========================================================================
     10. Back to Top Smooth Scroll
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
