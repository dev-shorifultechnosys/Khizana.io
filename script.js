/*
  Khizana Landing Page V5 Interactions
  ------------------------------------------------------------
  Clean vanilla JavaScript:
  - Mobile navigation
  - Sticky header elevation
  - Scroll reveal animation
  - Pricing billing toggle
  - Lead form demo state
  - Subtle card tilt on pointer devices
*/

(function () {
  'use strict';

  const body = document.body;
  const header = document.querySelector('[data-elevate]');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.main-nav a, .header-actions a');
  const revealItems = document.querySelectorAll('.reveal');
  const billingButtons = document.querySelectorAll('[data-billing]');
  const tiltCards = document.querySelectorAll('.tilt-card');
  const accessForm = document.querySelector('.access-form');
  const smartBuilder = document.querySelector('#smart-workflow');

  /* Header shadow / glass intensity after scroll */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Mobile navigation */
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('nav-open');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  });

  /* Scroll reveal using IntersectionObserver */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  /* Pricing monthly/annual toggle */
  function formatAED(value) {
    return `AED ${Number(value).toLocaleString('en-AE')}`;
  }

  billingButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.billing;
      billingButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

      document.querySelectorAll('[data-month]').forEach((price) => {
        const value = selected === 'annual' ? price.dataset.annual : price.dataset.month;
        price.textContent = formatAED(value);
      });
    });
  });

  /* Demo form state - keeps this static project safe without backend. */
  if (accessForm) {
    accessForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = accessForm.querySelector('button');
      const input = accessForm.querySelector('input');
      if (!button || !input) return;

      const originalText = button.textContent;
      button.textContent = 'Request sent';
      button.disabled = true;
      input.value = '';

      window.setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 2600);
    });
  }

  /* Subtle luxury tilt. Disabled automatically on touch devices. */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHover) {
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateX = y * -5;
        const rotateY = x * 5;

        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* Smart Workflow live customizer */
  if (smartBuilder) {
    const wardrobe = smartBuilder.querySelector('[data-live-wardrobe]');
    const priceNodes = smartBuilder.querySelectorAll('[data-live-price], [data-panel-price]');
    const widthLabel = smartBuilder.querySelector('[data-width-label]');
    const heightLabel = smartBuilder.querySelector('[data-height-label]');
    const depthLabel = smartBuilder.querySelector('[data-depth-label]');
    const liveWidth = smartBuilder.querySelector('[data-live-width]');
    const liveHeight = smartBuilder.querySelector('[data-live-height]');
    const liveDepth = smartBuilder.querySelector('[data-live-depth]');
    const summaryLayout = smartBuilder.querySelector('[data-summary-layout]');
    const summaryFinish = smartBuilder.querySelector('[data-summary-finish]');
    const summaryColour = smartBuilder.querySelector('[data-summary-colour]');

    const state = {
      width: 320,
      height: 260,
      depth: 60,
      layout: '3-door',
      door: 'sliding',
      material: 'walnut',
      finish: 'Walnut',
      colour: 'champagne',
      colourLabel: 'Champagne Beige',
      layoutAdd: 0,
      doorAdd: 0,
      materialAdd: 0,
      colourAdd: 0
    };

    function updateActiveButton(selector, activeButton) {
      smartBuilder.querySelectorAll(selector).forEach((button) => {
        button.classList.toggle('active', button === activeButton);
      });
    }

    function calculatePrice() {
      const measurementAdd = Math.max(0, state.width - 300) * 12 + Math.max(0, state.height - 240) * 9 + Math.max(0, state.depth - 55) * 18;
      return Math.round(8600 + measurementAdd + state.layoutAdd + state.doorAdd + state.materialAdd + state.colourAdd);
    }

    function updateCustomizer() {
      if (!wardrobe) return;
      wardrobe.dataset.layout = state.layout;
      wardrobe.dataset.door = state.door;
      wardrobe.dataset.material = state.material;
      wardrobe.dataset.color = state.colour;

      const displayLayout = `${state.layout} ${state.door}`.replace('-', ' ');
      const priceText = formatAED(calculatePrice());

      if (widthLabel) widthLabel.textContent = state.width;
      if (heightLabel) heightLabel.textContent = state.height;
      if (depthLabel) depthLabel.textContent = state.depth;
      if (liveWidth) liveWidth.textContent = state.width;
      if (liveHeight) liveHeight.textContent = state.height;
      if (liveDepth) liveDepth.textContent = state.depth;
      if (summaryLayout) summaryLayout.textContent = displayLayout;
      if (summaryFinish) summaryFinish.textContent = `${state.finish} / ${state.colourLabel}`;
      if (summaryColour) summaryColour.textContent = state.colourLabel;
      priceNodes.forEach((node) => { node.textContent = priceText; });
    }

    smartBuilder.querySelectorAll('[data-range]').forEach((range) => {
      range.addEventListener('input', () => {
        state[range.dataset.range] = Number(range.value);
        updateCustomizer();
      });
    });

    smartBuilder.querySelectorAll('[data-layout-choice]').forEach((button) => {
      button.addEventListener('click', () => {
        state.layout = button.dataset.layoutChoice;
        state.layoutAdd = Number(button.dataset.priceAdd || 0);
        updateActiveButton('[data-layout-choice]', button);
        updateCustomizer();
      });
    });

    smartBuilder.querySelectorAll('[data-door-choice]').forEach((button) => {
      button.addEventListener('click', () => {
        state.door = button.dataset.doorChoice;
        state.doorAdd = Number(button.dataset.priceAdd || 0);
        updateActiveButton('[data-door-choice]', button);
        updateCustomizer();
      });
    });

    smartBuilder.querySelectorAll('[data-material-choice]').forEach((button) => {
      button.addEventListener('click', () => {
        state.material = button.dataset.materialChoice;
        state.finish = button.dataset.finish || button.textContent.trim();
        state.materialAdd = Number(button.dataset.priceAdd || 0);
        updateActiveButton('[data-material-choice]', button);
        updateCustomizer();
      });
    });

    smartBuilder.querySelectorAll('[data-color-choice]').forEach((button) => {
      button.addEventListener('click', () => {
        state.colour = button.dataset.colorChoice;
        state.colourLabel = button.dataset.colourLabel || button.textContent.trim();
        state.colourAdd = Number(button.dataset.priceAdd || 0);
        updateActiveButton('[data-color-choice]', button);
        updateCustomizer();
      });
    });

    updateCustomizer();
  }

})();
