/**
 * Jain Associates — Core Javascript Engine
 * Contains premium animations, live tax solutions calculator,
 * viewport stats counting, accordion, navigation drawers and form feedbacks.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ==================== 1. PREMIUM LOADER DISMISSAL ====================
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 800); // Elegant brief buffer
    });
    // Fallback in case load event takes too long
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 2500);
  }

  // ==================== 2. MOBILE DRAWER NAVIGATION ====================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  const openMobileMenu = () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', openMobileMenu);
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ==================== 3. STICKY NAV ACTION ====================
  const header = document.getElementById('main-header');
  const stickyTriggerHeight = 38; // Height of the top bar

  const handleScrollNav = () => {
    const scrollY = window.scrollY;

    // Trigger size shrink (height reduction)
    if (scrollY > stickyTriggerHeight) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }

    // Dynamic color shifting based on scroll depth
    if (scrollY === 0) {
      header.classList.remove('scrolled-light', 'scrolled-medium', 'scrolled-deep');
    } else if (scrollY > 0 && scrollY < 250) {
      header.classList.add('scrolled-light');
      header.classList.remove('scrolled-medium', 'scrolled-deep');
    } else if (scrollY >= 250 && scrollY < 500) {
      header.classList.add('scrolled-medium');
      header.classList.remove('scrolled-light', 'scrolled-deep');
    } else {
      header.classList.add('scrolled-deep');
      header.classList.remove('scrolled-light', 'scrolled-medium');
    }
  };

  window.addEventListener('scroll', handleScrollNav, { passive: true });
  handleScrollNav(); // Call immediately on load

  // ==================== 4. ACCORDIONS (Values & FAQs) ====================
  const initAccordion = (triggersSelector, itemSelector, activeClass) => {
    const triggers = document.querySelectorAll(triggersSelector);
    
    triggers.forEach(trigger => {
      trigger.addEventListener('click', function() {
        const item = this.closest(itemSelector);
        const content = item.querySelector('.val-acc-content, .faq-content');
        
        // Close other items
        const siblingItems = item.parentElement.querySelectorAll(itemSelector);
        siblingItems.forEach(sibling => {
          if (sibling !== item && sibling.classList.contains(activeClass)) {
            sibling.classList.remove(activeClass);
            const siblingContent = sibling.querySelector('.val-acc-content, .faq-content');
            if (siblingContent) siblingContent.style.maxHeight = null;
          }
        });

        // Toggle current item
        if (item.classList.contains(activeClass)) {
          item.classList.remove(activeClass);
          content.style.maxHeight = null;
        } else {
          item.classList.add(activeClass);
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  };

  initAccordion('.val-acc-trigger', '.val-acc-item', 'active');
  initAccordion('.faq-trigger', '.faq-item', 'active');

  // ==================== 5. INTERACTIVE TAX CALCULATOR ====================
  const tabBtns = document.querySelectorAll('.tax-calc__tab-btn');
  const gstForm = document.getElementById('calc-gst-form');
  const corpForm = document.getElementById('calc-corp-form');

  // Tabs switching
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      tabBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const calcType = this.dataset.type;
      if (calcType === 'gst') {
        gstForm.classList.remove('hidden');
        corpForm.classList.add('hidden');
      } else {
        gstForm.classList.add('hidden');
        corpForm.classList.remove('hidden');
      }
    });
  });

  // Indian Currency Formatting Helper
  const formatIndianCurrency = (num) => {
    const strNum = Math.round(num).toString();
    let lastThree = strNum.substring(strNum.length - 3);
    const otherNumbers = strNum.substring(0, strNum.length - 3);
    if (otherNumbers !== '') {
      lastThree = ',' + lastThree;
    }
    const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    return `₹${formatted}`;
  };

  // GST Calculation Logic
  const calcGstBtn = document.getElementById('calc-gst-btn');
  if (calcGstBtn) {
    calcGstBtn.addEventListener('click', () => {
      const revenue = parseFloat(document.getElementById('gst-revenue').value) || 0;
      const rate = parseFloat(document.getElementById('gst-rate').value) || 0;
      const itc = parseFloat(document.getElementById('gst-itc').value) || 0;

      const grossGst = revenue * rate;
      const netGst = Math.max(0, grossGst - itc);

      document.getElementById('res-gross-gst').textContent = formatIndianCurrency(grossGst);
      document.getElementById('res-itc').textContent = `- ${formatIndianCurrency(itc)}`;
      document.getElementById('res-net-gst').textContent = formatIndianCurrency(netGst);
    });
  }

  // Corporate Tax Calculation Logic
  const calcCorpBtn = document.getElementById('calc-corp-btn');
  if (calcCorpBtn) {
    calcCorpBtn.addEventListener('click', () => {
      const profit = parseFloat(document.getElementById('corp-profit').value) || 0;
      const rate = parseFloat(document.getElementById('corp-type').value) || 0;

      const baseTax = profit * rate;
      const cess = baseTax * 0.04; // 4% Health & Education Cess
      const totalTax = baseTax + cess;

      document.getElementById('res-base-tax').textContent = formatIndianCurrency(baseTax);
      document.getElementById('res-cess-tax').textContent = formatIndianCurrency(cess);
      document.getElementById('res-total-corp').textContent = formatIndianCurrency(totalTax);
    });
  }

  // ==================== 6. SCROLL COUNTERS TRIGGER ====================
  const countElements = document.querySelectorAll('[data-count]');
  const countDuration = 1800; // Total count milliseconds

  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const start = 0;
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / countDuration, 1);
      
      // Ease out cubic multiplier
      const easeMultiplier = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(start + (target - start) * easeMultiplier);
      
      el.textContent = currentValue.toLocaleString('en-IN');

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        el.textContent = target.toLocaleString('en-IN');
      }
    };

    requestAnimationFrame(updateCount);
  };

  // Viewport observer for stats
  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    countElements.forEach(el => countObserver.observe(el));
  } else {
    // Fallback
    countElements.forEach(el => {
      el.textContent = parseFloat(el.dataset.count).toLocaleString('en-IN');
    });
  }

  // ==================== 7. VIDEO SECTION INTERACTION ====================
  const videoWrapper = document.getElementById('video-wrapper');
  const videoIframe = document.getElementById('video-iframe');

  if (videoWrapper && videoIframe) {
    videoWrapper.addEventListener('click', () => {
      videoWrapper.classList.add('playing');
      videoIframe.classList.remove('hidden');
    });
  }

  // ==================== 8. ENQUIRY FORM FEEDBACK ====================
  const enquiryForm = document.getElementById('secure-enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Basic validation
      const name = document.getElementById('client-name').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      const email = document.getElementById('client-email').value.trim();
      
      if (!name || !phone || !email) {
        showFeedback('Please fill out all mandatory fields.', 'error');
        return;
      }

      // Simulate secure partner routing submission
      showFeedback('Verifying details and routing directly to partners...', 'success');

      setTimeout(() => {
        showFeedback('Inquiry Submitted Safely. A Senior Advisory Partner will connect with you within 2 business hours.', 'success');
        enquiryForm.reset();
      }, 1500);
    });
  }

  const showFeedback = (msg, type) => {
    formFeedback.textContent = msg;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.classList.remove('hidden');
  };

  // ==================== 9. NEWSLETTER FORM FEEDBACK ====================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      newsletterFeedback.textContent = 'Enrolling in regulatory notifications...';
      newsletterFeedback.classList.remove('hidden');

      setTimeout(() => {
        newsletterFeedback.textContent = 'Subscribed successfully. Welcome to our Board Briefings.';
        newsletterForm.reset();
      }, 1200);
    });
  }

  // ==================== 10. MEGA MENU DATA LINKING ====================
  const megaLinks = document.querySelectorAll('.mega-menu__link');
  megaLinks.forEach(link => {
    link.addEventListener('click', function() {
      const tabTarget = this.dataset.tab;
      // Navigate to Bento grid
      const bentoSection = document.getElementById('services-bento');
      if (bentoSection) {
        bentoSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Highlight target bento item
      const bentoItems = document.querySelectorAll('.bento-item');
      bentoItems.forEach(item => {
        item.style.borderColor = '';
        if (item.dataset.service === tabTarget) {
          item.style.borderColor = '#C5A059';
          item.style.boxShadow = '0 0 20px rgba(197, 160, 89, 0.4)';
          setTimeout(() => {
            item.style.boxShadow = '';
          }, 3000);
        }
      });
    });
  });

});
