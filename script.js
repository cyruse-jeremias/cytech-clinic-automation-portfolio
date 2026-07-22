(() => {
  'use strict';

  const config = window.CYTECH_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const tabletNavigationQuery = window.matchMedia('(max-width: 980px)');
  const focusableSelector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  const isReducedMotion = () => reducedMotionQuery.matches;
  const isVisible = element => Boolean(element && !element.hidden && element.getClientRects().length);
  const getFocusable = root => $$(focusableSelector, root).filter(isVisible);

  /* Navigation */
  const header = $('.site-header');
  const navShell = $('.nav-shell');
  const navToggle = $('.nav-toggle');
  const navLinks = $('.nav-links');
  let navIsOpen = false;
  let headerFrame = 0;

  const updateHeader = () => {
    headerFrame = 0;
    header?.classList.toggle('scrolled', window.scrollY > 24);
  };

  const setNavigationOpen = (open, options = {}) => {
    if (!navToggle || !navLinks) return;
    navIsOpen = Boolean(open && tabletNavigationQuery.matches);
    navToggle.setAttribute('aria-expanded', String(navIsOpen));
    navToggle.setAttribute('aria-label', navIsOpen ? 'Close navigation' : 'Open navigation');
    navLinks.classList.toggle('open', navIsOpen);
    document.body.classList.toggle('navigation-open', navIsOpen);

    if (navIsOpen && options.focusFirst) {
      requestAnimationFrame(() => $('a', navLinks)?.focus({ preventScroll: true }));
    } else if (!navIsOpen && options.returnFocus) {
      navToggle.focus({ preventScroll: true });
    }
  };

  window.addEventListener('scroll', () => {
    if (!headerFrame) headerFrame = requestAnimationFrame(updateHeader);
  }, { passive: true });
  updateHeader();

  navToggle?.addEventListener('click', () => {
    setNavigationOpen(!navIsOpen, { focusFirst: !navIsOpen });
  });

  $$('.nav-links a').forEach(link => {
    link.addEventListener('click', () => setNavigationOpen(false));
  });

  document.addEventListener('pointerdown', event => {
    if (navIsOpen && navShell && !navShell.contains(event.target)) {
      setNavigationOpen(false);
    }
  });

  tabletNavigationQuery.addEventListener('change', () => setNavigationOpen(false));

  /* Fine-pointer cursor effect */
  const cursorGlow = $('.cursor-glow');
  let cursorFrame = 0;
  let cursorX = -500;
  let cursorY = -500;

  document.addEventListener('pointermove', event => {
    if (!cursorGlow || !finePointerQuery.matches || isReducedMotion()) return;
    cursorX = event.clientX;
    cursorY = event.clientY;
    if (cursorFrame) return;
    cursorFrame = requestAnimationFrame(() => {
      cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      cursorFrame = 0;
    });
  }, { passive: true });

  /* Subtle hero depth on fine-pointer devices */
  const heroVisual = $('.hero-visual');
  let sceneFrame = 0;
  let sceneX = 0;
  let sceneY = 0;

  const resetHeroDepth = () => {
    if (!heroVisual) return;
    sceneX = 0;
    sceneY = 0;
    heroVisual.style.setProperty('--scene-x', '0');
    heroVisual.style.setProperty('--scene-y', '0');
  };

  heroVisual?.addEventListener('pointermove', event => {
    if (!finePointerQuery.matches || isReducedMotion() || window.innerWidth <= 1050) return;
    const rect = heroVisual.getBoundingClientRect();
    sceneX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    sceneY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    if (sceneFrame) return;
    sceneFrame = requestAnimationFrame(() => {
      heroVisual.style.setProperty('--scene-x', sceneX.toFixed(3));
      heroVisual.style.setProperty('--scene-y', sceneY.toFixed(3));
      sceneFrame = 0;
    });
  }, { passive: true });

  heroVisual?.addEventListener('pointerleave', resetHeroDepth);

  document.addEventListener('pointermove', event => {
    if (heroVisual && !heroVisual.contains(event.target) && (sceneX || sceneY)) resetHeroDepth();
  }, { passive: true });

  /* Restrained depth for the connected operations ecosystem */
  const ecosystem = $('.ecosystem');
  let ecosystemFrame = 0;

  const resetEcosystemDepth = () => {
    if (!ecosystem) return;
    ecosystem.style.setProperty('--eco-x', '0');
    ecosystem.style.setProperty('--eco-y', '0');
  };

  ecosystem?.addEventListener('pointermove', event => {
    if (!finePointerQuery.matches || isReducedMotion() || window.innerWidth <= 900) return;
    const rect = ecosystem.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    if (ecosystemFrame) return;
    ecosystemFrame = requestAnimationFrame(() => {
      ecosystem.style.setProperty('--eco-x', x.toFixed(3));
      ecosystem.style.setProperty('--eco-y', y.toFixed(3));
      ecosystemFrame = 0;
    });
  }, { passive: true });

  ecosystem?.addEventListener('pointerleave', resetEcosystemDepth);

  /* Restrained pointer depth for the AI operations opening */
  const aiopsOpeningVisual = $('.aiops-opening-visual');
  let aiopsDepthFrame = 0;

  const resetAiopsDepth = () => {
    if (!aiopsOpeningVisual) return;
    aiopsOpeningVisual.style.setProperty('--aiops-x', '0');
    aiopsOpeningVisual.style.setProperty('--aiops-y', '0');
  };

  aiopsOpeningVisual?.addEventListener('pointermove', event => {
    if (!finePointerQuery.matches || isReducedMotion() || window.innerWidth <= 980) return;
    const rect = aiopsOpeningVisual.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    if (aiopsDepthFrame) return;
    aiopsDepthFrame = requestAnimationFrame(() => {
      aiopsOpeningVisual.style.setProperty('--aiops-x', x.toFixed(3));
      aiopsOpeningVisual.style.setProperty('--aiops-y', y.toFixed(3));
      aiopsDepthFrame = 0;
    });
  }, { passive: true });

  aiopsOpeningVisual?.addEventListener('pointerleave', resetAiopsDepth);

  /* Reveal and motion observers */
  const revealElements = $$('.reveal');
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const delay = isReducedMotion() ? 0 : Number(entry.target.dataset.delay || 0);
          window.setTimeout(() => entry.target.classList.add('visible'), delay);
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' })
    : null;

  revealElements.forEach(element => {
    if (isReducedMotion() || !revealObserver) element.classList.add('visible');
    else revealObserver.observe(element);
  });

  const motionElements = $$('.hero, .trust-strip, .problem-grid, .channel-panel, .ecosystem, .architecture-actions, .dashboard-shell, .ghl-preview-frame, .ghl-card, .video-shell, .system-handoff, .aiops-section, .aiops-opening-visual, .aiops-sequence, .aiops-architecture, .aiops-proof-mosaic, .aiops-outcomes');
  const motionObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          entry.target.classList.toggle('motion-active', entry.isIntersecting && !isReducedMotion());
        });
      }, { threshold: 0.08, rootMargin: '8% 0px' })
    : null;

  motionElements.forEach(element => {
    if (motionObserver) motionObserver.observe(element);
    else if (!isReducedMotion()) element.classList.add('motion-active');
  });

  const syncMotionPreference = () => {
    document.documentElement.classList.toggle('reduced-motion', isReducedMotion());
    if (isReducedMotion()) {
      revealElements.forEach(element => element.classList.add('visible'));
      motionElements.forEach(element => element.classList.remove('motion-active'));
      if (cursorGlow) cursorGlow.style.opacity = '0';
      resetHeroDepth();
      resetEcosystemDepth();
      resetAiopsDepth();
      return;
    }

    if (cursorGlow) cursorGlow.style.opacity = '';
    motionElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      element.classList.toggle('motion-active', rect.bottom > 0 && rect.top < window.innerHeight);
    });
  };

  reducedMotionQuery.addEventListener('change', syncMotionPreference);
  syncMotionPreference();

  /* Journey tabs */
  const journeyData = {
    booking: {
      eyebrow: 'CLIENT ENTRY',
      title: 'A cleaner booking experience with the operational rules built in.',
      body: 'The client completes one branded form. Behind the scenes, the workflow checks clinic availability, protects weekends and lunch hours, prevents calendar conflicts, and creates connected records only after the request is valid.',
      image: 'assets/booking-page.webp',
      width: 1341,
      height: 1151,
      alt: 'Custom online veterinary appointment booking page',
      benefits: ['Reduce back-and-forth schedule checking', 'Keep appointment details consistent across connected tools', 'Use the same booking link on a website, social profile, ad, or QR code'],
      proof: 'Proof shown: custom booking page, schedule protection, conflict handling, successful appointment creation.'
    },
    selfservice: {
      eyebrow: 'CLIENT SELF-SERVICE',
      title: 'Let clients manage simple appointment changes without creating another staff task.',
      body: 'The confirmation email includes secure management links. A reschedule request is validated against clinic hours, lunch rules, and Calendar availability before connected appointment details, reminders, notifications, and records are updated.',
      image: 'assets/reschedule-form.webp',
      width: 615,
      height: 902,
      alt: 'Secure client appointment rescheduling page',
      benefits: ['Reduce routine reschedule calls', 'Keep the Calendar and database aligned', 'Send an updated confirmation with the previous and new schedule'],
      proof: 'Proof shown: secure form, updated appointment details, revised email, and connected workflow activity.'
    },
    staff: {
      eyebrow: 'STAFF OPERATIONS',
      title: 'Give staff a simple operational interface instead of exposing the backend.',
      body: 'Using the Booking ID, staff can retrieve the appointment, update visit and payment status, record notes, and add clinic items. The portal keeps the user experience simple while n8n handles the connected actions.',
      image: 'assets/add-charges.webp',
      width: 852,
      height: 1193,
      alt: 'Staff portal with visit, payment, and add-on item update fields',
      benefits: ['Reduce manual edits across multiple tabs', 'Standardize how visits, payments, and add-ons are recorded', 'Allow staff to work without opening n8n'],
      proof: 'Proof shown: Booking ID lookup, appointment details, payment fields, add-on selection, total calculation, and submission.'
    },
    inventory: {
      eyebrow: 'INVENTORY & ALERTS',
      title: 'Connect the sale to the stock movement while the transaction is happening.',
      body: 'When an add-on item is submitted, the workflow creates a line item, updates revenue, deducts the quantity from inventory, checks the reorder threshold, and sends a low-stock alert when action is needed.',
      image: 'assets/inventory-db.webp',
      width: 1886,
      height: 955,
      alt: 'Inventory database showing quantity and low-stock status',
      benefits: ['Reduce delayed or forgotten stock updates', 'Keep add-on revenue and inventory tied to the same transaction', 'Surface reorder risk without waiting for a manual inventory count'],
      proof: 'Proof shown: inventory quantity change, low-stock status, line-item record, Slack alert, and duplicate protection.'
    },
    reporting: {
      eyebrow: 'REVENUE & REPORTING',
      title: 'Turn operational records into a dashboard management can actually use.',
      body: 'Appointment values, payment status, cancellations, and add-on line items feed a reporting layer that separates expected, paid, cancelled, and add-on revenue while showing weekly, monthly, category, and top-item trends.',
      image: 'assets/revenue-dashboard.webp',
      width: 1473,
      height: 1091,
      alt: 'Revenue dashboard with operational revenue charts and metrics',
      benefits: ['See paid revenue separately from expected value', 'Track clinic-item add-ons without losing line-item detail', 'Use workflow data directly instead of rebuilding the report manually'],
      proof: 'Proof shown: headline metrics, weekly trend, monthly comparison, category revenue, and top-selling add-on items.'
    }
  };

  const journeyTabs = $$('.journey-tab');
  const journeyPanel = $('#journey-panel');
  const journeyImg = $('#journey-image');
  const journeyImageButton = $('.journey-image');
  const journeyEyebrow = $('#journey-eyebrow');
  const journeyTitle = $('#journey-title');
  const journeyBody = $('#journey-body');
  const journeyBenefits = $('#journey-benefits');
  const journeyProof = $('#journey-proof');
  let journeySwapTimer = 0;

  const activateJourneyTab = tab => {
    const data = journeyData[tab?.dataset.step];
    if (!data) return;

    journeyTabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    journeyPanel?.setAttribute('aria-labelledby', tab.id);

    window.clearTimeout(journeySwapTimer);
    journeyImg.style.opacity = '0';
    journeySwapTimer = window.setTimeout(() => {
      journeyImg.src = data.image;
      journeyImg.alt = data.alt;
      journeyImg.width = data.width;
      journeyImg.height = data.height;
      journeyImageButton.dataset.image = data.image;
      journeyImageButton.dataset.title = data.title;
      journeyEyebrow.textContent = data.eyebrow;
      journeyTitle.textContent = data.title;
      journeyBody.textContent = data.body;
      journeyBenefits.replaceChildren(...data.benefits.map(benefit => {
        const item = document.createElement('li');
        item.textContent = benefit;
        return item;
      }));
      journeyProof.textContent = data.proof;
      journeyImg.style.opacity = '1';
    }, isReducedMotion() ? 0 : 160);
  };

  journeyTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateJourneyTab(tab));
    tab.addEventListener('keydown', event => {
      let targetIndex = index;
      if (event.key === 'ArrowRight') targetIndex = (index + 1) % journeyTabs.length;
      else if (event.key === 'ArrowLeft') targetIndex = (index - 1 + journeyTabs.length) % journeyTabs.length;
      else if (event.key === 'Home') targetIndex = 0;
      else if (event.key === 'End') targetIndex = journeyTabs.length - 1;
      else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateJourneyTab(tab);
        return;
      } else return;

      event.preventDefault();
      const target = journeyTabs[targetIndex];
      target.focus();
      activateJourneyTab(target);
    });
  });

  /* AI operations tabs remain fully readable without JavaScript, then enhance into a tab interface. */
  const aiopsSequence = $('.aiops-sequence');
  const aiopsTabs = $$('.aiops-tab', aiopsSequence || document);
  const aiopsPanels = $$('.aiops-tabpanel', aiopsSequence || document);
  let aiopsStageTimer = 0;

  const activateAiopsTab = (tab, options = {}) => {
    if (!tab || !aiopsSequence) return;
    const panelId = tab.getAttribute('aria-controls');
    const nextIndex = aiopsTabs.indexOf(tab);
    const currentIndex = aiopsTabs.findIndex(item => item.getAttribute('aria-selected') === 'true');
    if (nextIndex < 0) return;

    aiopsSequence.dataset.motionDirection = nextIndex < currentIndex ? 'backward' : 'forward';
    aiopsSequence.dataset.activeStage = tab.dataset.aiopsTab || '';
    aiopsSequence.style.setProperty('--aiops-stage-progress', `${((nextIndex + 1) / aiopsTabs.length) * 100}%`);

    if (!options.initial && nextIndex !== currentIndex && !isReducedMotion()) {
      window.clearTimeout(aiopsStageTimer);
      aiopsSequence.classList.remove('is-stage-changing');
      aiopsSequence.getBoundingClientRect();
      aiopsSequence.classList.add('is-stage-changing');
      aiopsStageTimer = window.setTimeout(() => aiopsSequence.classList.remove('is-stage-changing'), 720);
    }

    aiopsTabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    aiopsPanels.forEach(panel => {
      panel.hidden = panel.id !== panelId;
    });
  };

  if (aiopsSequence && aiopsTabs.length && aiopsPanels.length) {
    aiopsSequence.classList.add('is-enhanced');
    activateAiopsTab(aiopsTabs.find(tab => tab.getAttribute('aria-selected') === 'true') || aiopsTabs[0], { initial: true });

    aiopsTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateAiopsTab(tab));
      tab.addEventListener('keydown', event => {
        let targetIndex = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') targetIndex = (index + 1) % aiopsTabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') targetIndex = (index - 1 + aiopsTabs.length) % aiopsTabs.length;
        else if (event.key === 'Home') targetIndex = 0;
        else if (event.key === 'End') targetIndex = aiopsTabs.length - 1;
        else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activateAiopsTab(tab);
          return;
        } else return;

        event.preventDefault();
        const target = aiopsTabs[targetIndex];
        target.focus();
        activateAiopsTab(target);
      });
    });
  }

  /* Shared accessible dialog controller */
  const inertRegions = [...document.body.children].filter(element =>
    !element.classList.contains('modal') && !element.classList.contains('toast')
  );
  let activeDialog = null;
  const previousInertState = new Map();

  const setBackgroundInert = inert => {
    inertRegions.forEach(region => {
      if (inert) {
        if (!previousInertState.has(region)) previousInertState.set(region, region.inert);
        region.inert = true;
      } else {
        region.inert = previousInertState.get(region) || false;
      }
    });
    if (!inert) previousInertState.clear();
  };

  class DialogController {
    constructor(root, options = {}) {
      this.root = root;
      this.options = options;
      this.trigger = null;
      this.closeTimer = 0;
      this.root?.addEventListener('keydown', event => this.handleKeydown(event));
    }

    open(trigger, initialFocus) {
      if (!this.root) return;
      if (activeDialog && activeDialog !== this) activeDialog.close({ restoreFocus: false, immediate: true });
      window.clearTimeout(this.closeTimer);
      this.trigger = trigger || document.activeElement;
      activeDialog = this;
      this.root.hidden = false;
      this.root.setAttribute('aria-hidden', 'false');
      document.body.classList.add('dialog-open');
      setBackgroundInert(true);
      this.options.onOpen?.();
      this.root.getBoundingClientRect();
      requestAnimationFrame(() => {
        this.root.classList.add('open');
        const focusTarget = initialFocus || getFocusable(this.root)[0] || $('[role="document"]', this.root);
        focusTarget?.focus({ preventScroll: true });
      });
    }

    close(options = {}) {
      if (!this.root || this.root.hidden) return;
      const restoreFocus = options.restoreFocus !== false;
      this.root.classList.remove('open');
      this.root.setAttribute('aria-hidden', 'true');
      this.options.onClose?.();
      const finish = () => {
        this.root.hidden = true;
        if (activeDialog === this) {
          activeDialog = null;
          setBackgroundInert(false);
          document.body.classList.remove('dialog-open');
        }
        if (restoreFocus && this.trigger?.isConnected) this.trigger.focus({ preventScroll: true });
      };

      if (options.immediate || isReducedMotion()) finish();
      else this.closeTimer = window.setTimeout(finish, 240);
    }

    handleKeydown(event) {
      if (event.key !== 'Tab') return;
      const focusable = getFocusable(this.root);
      if (!focusable.length) {
        event.preventDefault();
        $('[role="document"]', this.root)?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  /* Screenshot and workflow dialog */
  const workflowDetails = {
    booking: {
      kicker: 'WORKFLOW 01 · CLIENT BOOKING',
      summary: 'Turn a website or social-media booking request into a validated appointment—without asking staff to re-enter the same information.',
      description: 'This workflow receives the booking form, cleans and validates the submitted details, checks clinic operating rules and Google Calendar availability, then creates the connected client, pet, appointment, expected-revenue, Calendar, email, Slack, and log records only after the request passes validation.',
      flow: ['Booking form', 'Input validation', 'Clinic-rule check', 'Calendar conflict check', 'Connected records', 'Email + Slack + log'],
      benefits: [
        'Reduce manual schedule checking and repeated data entry.',
        'Prevent invalid dates, lunch-hour requests, and calendar conflicts before records are created.',
        'Use the same booking experience from a website, Facebook page, Instagram bio, ad campaign, Google Business Profile, or QR code.',
        'Give staff immediate visibility without requiring them to monitor the booking form.'
      ],
      safeguard: 'Built-in controls: required-field validation, clinic-day and operating-hour rules, lunch-break protection, Calendar conflict checks, structured IDs, secure management tokens, and workflow logging.'
    },
    client: {
      kicker: 'WORKFLOW 02 · CLIENT SELF-SERVICE',
      summary: 'Let clients handle routine appointment changes while keeping every connected record synchronized.',
      description: 'Using the Booking ID and a unique management token, the client can submit a secure reschedule or cancellation request. The workflow revalidates the new schedule, updates the appointment database and Google Calendar, adjusts revenue state when required, refreshes reminder timing, and sends updated email and Slack notifications.',
      flow: ['Secure link', 'Booking ID + token check', 'Reschedule / cancel request', 'Schedule revalidation', 'Calendar + database update', 'Email + Slack + log'],
      benefits: [
        'Reduce routine calls and staff interruptions for simple appointment changes.',
        'Avoid mismatched dates between the confirmation email, Calendar, reminders, and operational database.',
        'Give clients a more convenient experience without exposing internal systems.',
        'Preserve an auditable record of the requested change and workflow result.'
      ],
      safeguard: 'Built-in controls: Booking ID and token verification, clinic-hours validation, lunch-break protection, conflict checks, conditional Calendar actions, updated confirmations, and success/error logs.'
    },
    staff: {
      kicker: 'WORKFLOW 03 · STAFF OPERATIONS',
      summary: 'Convert one staff update into the connected operational actions that normally happen across several tools.',
      description: 'Staff retrieves the appointment using the Booking ID, records visit and payment status, adds notes, and selects clinic items or services. n8n then updates the appointment and revenue records, creates line items, calculates the new total, deducts inventory, checks reorder thresholds, sends operational alerts, and logs the transaction.',
      flow: ['Booking ID lookup', 'Visit + payment update', 'Add-on selection', 'Revenue + line item update', 'Inventory deduction', 'Low-stock alert + log'],
      benefits: [
        'Reduce manual edits across appointment, revenue, line-item, and inventory records.',
        'Standardize how completed visits, payments, notes, and add-on sales are recorded.',
        'Make inventory movement happen at the same time as the transaction—not hours or days later.',
        'Allow staff to use a simple portal without opening n8n or directly editing backend tables.'
      ],
      safeguard: 'Built-in controls: Booking ID lookup, item-price retrieval, quantity and stock checks, duplicate-processing protection, low-stock threshold detection, structured status updates, and workflow logging.'
    }
  };

  const imageDimensions = {
    'assets/booking-page.webp': [1341, 1151],
    'assets/revenue-dashboard.webp': [1473, 1091],
    'assets/workflow-booking.webp': [1900, 511],
    'assets/workflow-client.webp': [1900, 720],
    'assets/workflow-staff.webp': [1900, 719],
    'assets/weekend-protection.webp': [1225, 1043],
    'assets/lunch-protection.webp': [1290, 1067],
    'assets/confirmation-email.webp': [1768, 1101],
    'assets/duplicate-protection.webp': [865, 1169],
    'assets/slack-booking.webp': [1669, 1158],
    'assets/slack-status.webp': [1760, 1180],
    'assets/slack-low-stock.webp': [1833, 1172],
    'assets/appointments-db.webp': [1900, 676],
    'assets/inventory-db.webp': [1886, 955],
    'assets/logs-db.webp': [1011, 1105],
    'assets/zapier/01-zapier-workflow.webp': [1111, 1187],
    'assets/zapier/02-slack-operations-overview.webp': [1219, 255],
    'assets/zapier/03-revenue-answer.webp': [990, 394],
    'assets/zapier/04-inventory-answer.webp': [1000, 540],
    'assets/zapier/05-task-approval-and-created.webp': [988, 580],
    'assets/zapier/06-clickup-board.webp': [2400, 576],
    'assets/zapier/07-zapier-activity.webp': [2400, 417]
  };

  const lightbox = $('#lightbox');
  const lightboxPanel = $('#lightbox-panel');
  const lightboxImage = $('#lightbox-image');
  const lightboxTitle = $('#lightbox-title');
  const lightboxKicker = $('#lightbox-kicker');
  const lightboxDetails = $('#lightbox-details');
  const lightboxSummaryTitle = $('#lightbox-summary-title');
  const lightboxDescription = $('#lightbox-description');
  const lightboxFlow = $('#lightbox-flow');
  const lightboxBenefits = $('#lightbox-benefits');
  const lightboxSafeguard = $('#lightbox-safeguard');
  const lightboxDialog = new DialogController(lightbox);

  const openLightbox = button => {
    const detail = workflowDetails[button.dataset.workflow];
    const dimensions = imageDimensions[button.dataset.image];
    lightboxImage.src = button.dataset.image;
    lightboxImage.alt = button.dataset.title || 'Project screenshot';
    if (dimensions) {
      lightboxImage.width = dimensions[0];
      lightboxImage.height = dimensions[1];
    }
    lightboxTitle.textContent = button.dataset.title || 'Project Screenshot';
    lightboxKicker.textContent = detail?.kicker || 'PROJECT PROOF';
    lightboxPanel.classList.toggle('has-details', Boolean(detail));
    lightboxDetails.hidden = !detail;

    if (detail) {
      lightboxSummaryTitle.textContent = detail.summary;
      lightboxDescription.textContent = detail.description;
      const flowNodes = [];
      detail.flow.forEach((step, index) => {
        const node = document.createElement('span');
        node.textContent = step;
        flowNodes.push(node);
        if (index < detail.flow.length - 1) {
          const arrow = document.createElement('i');
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '→';
          flowNodes.push(arrow);
        }
      });
      lightboxFlow.replaceChildren(...flowNodes);
      lightboxBenefits.replaceChildren(...detail.benefits.map(benefit => {
        const item = document.createElement('li');
        item.textContent = benefit;
        return item;
      }));
      lightboxSafeguard.textContent = detail.safeguard;
    }

    lightboxDialog.open(button, $('.modal-close', lightbox));
  };

  $$('.js-lightbox').forEach(button => button.addEventListener('click', () => openLightbox(button)));
  $$('.js-close-modal').forEach(button => button.addEventListener('click', () => lightboxDialog.close()));

  /* Bunny video dialog with loading, timeout, retry, and fallback states */
  const videoModal = $('#video-modal');
  const videoEmbed = $('#video-embed');
  const videoPending = $('#video-pending');
  const videoStateTitle = $('#video-state-title');
  const videoStatus = $('#video-status');
  const videoRetry = $('#video-retry');
  const videoExternal = $('#video-external');
  let videoLoadTimer = 0;
  let currentVideo = null;

  const normalizeVideo = raw => {
    if (!raw) return null;
    try {
      const url = new URL(raw, window.location.href);
      if (url.hostname.includes('youtube.com')) {
        const id = url.searchParams.get('v');
        return id ? { embed: `https://www.youtube.com/embed/${id}?autoplay=0&rel=0`, external: raw, type: 'iframe' } : { external: raw, type: 'external' };
      }
      if (url.hostname === 'youtu.be') return { embed: `https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=0&rel=0`, external: raw, type: 'iframe' };
      if (url.hostname.includes('player.mediadelivery.net')) {
        url.searchParams.set('autoplay', 'false');
        url.searchParams.set('muted', 'false');
        url.searchParams.set('preload', 'true');
        url.searchParams.set('responsive', 'true');
        return { embed: url.href, external: url.href, type: 'iframe' };
      }
      if (url.hostname.includes('vimeo.com')) {
        const id = url.pathname.split('/').filter(Boolean).pop();
        return { embed: `https://player.vimeo.com/video/${id}?autoplay=0`, external: raw, type: 'iframe' };
      }
      if (/\.(mp4|webm)(\?|$)/i.test(url.href)) return { embed: url.href, external: raw, type: 'video' };
      return { external: raw, type: 'external' };
    } catch {
      return null;
    }
  };

  const setVideoState = (state, message) => {
    videoEmbed.dataset.state = state;
    videoRetry.hidden = !['delayed', 'error'].includes(state);
    const copy = {
      loading: ['Loading secure player', 'The walkthrough poster will remain visible until the Bunny player is ready.'],
      loaded: ['Player ready', 'The Bunny player is ready. Start playback when you are ready.'],
      delayed: ['Player is taking longer than expected', 'You can retry the embedded player or open the walkthrough in a new tab.'],
      error: ['Player could not be loaded', 'Retry the embedded player or use the external-player link below.'],
      unavailable: ['Walkthrough temporarily unavailable', 'Please use the contact options to request the technical walkthrough.']
    }[state];
    videoStateTitle.textContent = copy[0];
    videoStatus.textContent = message || copy[1];
  };

  const clearVideoPlayer = () => {
    window.clearTimeout(videoLoadTimer);
    videoEmbed.querySelectorAll('.video-player').forEach(element => element.remove());
  };

  const markVideoLoaded = player => {
    window.clearTimeout(videoLoadTimer);
    player.tabIndex = 0;
    setVideoState('loaded');
  };

  const createVideoPlayer = () => {
    clearVideoPlayer();
    currentVideo = normalizeVideo(config.fullVideoUrl);
    videoExternal.hidden = !currentVideo?.external;
    if (currentVideo?.external) videoExternal.href = currentVideo.external;

    if (!currentVideo || currentVideo.type === 'external') {
      setVideoState(currentVideo?.external ? 'error' : 'unavailable');
      return;
    }

    setVideoState('loading');
    let player;
    if (currentVideo.type === 'iframe') {
      player = document.createElement('iframe');
      player.src = currentVideo.embed;
      player.title = 'Paws and Care automation technical walkthrough';
      player.loading = 'eager';
      player.allow = 'accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.allowFullscreen = true;
    } else {
      player = document.createElement('video');
      player.src = currentVideo.embed;
      player.controls = true;
      player.autoplay = false;
      player.preload = 'metadata';
      player.playsInline = true;
      player.addEventListener('loadeddata', () => markVideoLoaded(player), { once: true });
    }

    player.className = 'video-player';
    player.tabIndex = -1;
    player.addEventListener('load', () => markVideoLoaded(player), { once: true });
    player.addEventListener('error', () => {
      window.clearTimeout(videoLoadTimer);
      setVideoState('error');
    }, { once: true });
    videoEmbed.append(player);
    videoLoadTimer = window.setTimeout(() => {
      if (videoEmbed.dataset.state === 'loading') setVideoState('delayed');
    }, 7000);
  };

  const videoDialog = new DialogController(videoModal, {
    onClose: () => {
      clearVideoPlayer();
      setVideoState('loading');
    }
  });

  const openVideo = button => {
    videoDialog.open(button, $('.modal-close', videoModal));
    createVideoPlayer();
  };

  $$('.js-open-video').forEach(button => button.addEventListener('click', () => openVideo(button)));
  $$('.js-close-video').forEach(button => button.addEventListener('click', () => videoDialog.close()));
  videoRetry?.addEventListener('click', createVideoPlayer);

  /* Configuration-backed contact and external links */
  const email = config.email || 'Cyrusejeremias29@gmail.com';
  const phone = config.phone || '+639564432202';
  const toast = $('#toast');
  let toastTimer = 0;

  $$('.js-email-link').forEach(link => {
    link.href = `mailto:${email}?subject=Clinic%20Automation%20Project%20Inquiry`;
  });
  $$('.js-email-text').forEach(element => { element.textContent = email; });
  $$('.js-phone-link').forEach(link => { link.href = `tel:${phone}`; });
  if (config.ghlPortfolioUrl) $$('.js-ghl-link').forEach(link => { link.href = config.ghlPortfolioUrl; });

  const fallbackCopy = value => {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    return copied;
  };

  const showToast = message => {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  };

  $$('.js-copy-email').forEach(button => button.addEventListener('click', async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      try { copied = fallbackCopy(email); } catch { copied = false; }
    }
    showToast(copied ? `${email} copied to clipboard.` : `Copy unavailable. Email: ${email}`);
  }));

  /* Footer navigation */
  const backToTopLink = $('.js-back-to-top');
  const scrollToPageTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
  };

  backToTopLink?.addEventListener('click', event => {
    event.preventDefault();
    scrollToPageTop();
  });

  backToTopLink?.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    scrollToPageTop();
  });

  /* Global Escape handling gives the active layer priority. */
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (activeDialog) {
      event.preventDefault();
      activeDialog.close();
    } else if (navIsOpen) {
      event.preventDefault();
      setNavigationOpen(false, { returnFocus: true });
    }
  });
})();
