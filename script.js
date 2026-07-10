(() => {
  const config = window.CYTECH_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const header = $('.site-header');
  const navToggle = $('.nav-toggle');
  const navLinks = $('.nav-links');
  const toast = $('#toast');
  const cursorGlow = $('.cursor-glow');

  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 24), { passive: true });
  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navLinks.classList.toggle('open', !open);
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }));

  document.addEventListener('pointermove', e => {
    if (cursorGlow) { cursorGlow.style.left = `${e.clientX}px`; cursorGlow.style.top = `${e.clientY}px`; }
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .12 });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  const journeyData = {
    booking: {
      eyebrow: 'CLIENT ENTRY',
      title: 'A cleaner booking experience with the operational rules built in.',
      body: 'The client completes one branded form. Behind the scenes, the workflow checks clinic availability, protects weekends and lunch hours, prevents calendar conflicts, and creates connected records only after the request is valid.',
      image: 'assets/booking-page.webp',
      alt: 'Custom online veterinary appointment booking page',
      benefits: ['Reduce back-and-forth schedule checking','Keep appointment details consistent across connected tools','Use the same booking link on a website, social profile, ad, or QR code'],
      proof: 'Proof shown: custom booking page, schedule protection, conflict handling, successful appointment creation.'
    },
    selfservice: {
      eyebrow: 'CLIENT SELF-SERVICE',
      title: 'Let clients manage simple appointment changes without creating another staff task.',
      body: 'The confirmation email includes secure management links. A reschedule request is validated against clinic hours, lunch rules, and Calendar availability before connected appointment details, reminders, notifications, and records are updated.',
      image: 'assets/reschedule-form.webp',
      alt: 'Secure client appointment rescheduling page',
      benefits: ['Reduce routine reschedule calls','Keep the Calendar and database aligned','Send an updated confirmation with the previous and new schedule'],
      proof: 'Proof shown: secure form, updated appointment details, revised email, and connected workflow activity.'
    },
    staff: {
      eyebrow: 'STAFF OPERATIONS',
      title: 'Give staff a simple operational interface instead of exposing the backend.',
      body: 'Using the Booking ID, staff can retrieve the appointment, update visit and payment status, record notes, and add clinic items. The portal keeps the user experience simple while n8n handles the connected actions.',
      image: 'assets/add-charges.webp',
      alt: 'Staff portal with visit, payment, and add-on item update fields',
      benefits: ['Reduce manual edits across multiple tabs','Standardize how visits, payments, and add-ons are recorded','Allow staff to work without opening n8n'],
      proof: 'Proof shown: Booking ID lookup, appointment details, payment fields, add-on selection, total calculation, and submission.'
    },
    inventory: {
      eyebrow: 'INVENTORY & ALERTS',
      title: 'Connect the sale to the stock movement while the transaction is happening.',
      body: 'When an add-on item is submitted, the workflow creates a line item, updates revenue, deducts the quantity from inventory, checks the reorder threshold, and sends a low-stock alert when action is needed.',
      image: 'assets/inventory-db.webp',
      alt: 'Inventory database showing quantity and low-stock status',
      benefits: ['Reduce delayed or forgotten stock updates','Keep add-on revenue and inventory tied to the same transaction','Surface reorder risk without waiting for a manual inventory count'],
      proof: 'Proof shown: inventory quantity change, low-stock status, line-item record, Slack alert, and duplicate protection.'
    },
    reporting: {
      eyebrow: 'REVENUE & REPORTING',
      title: 'Turn operational records into a dashboard management can actually use.',
      body: 'Appointment values, payment status, cancellations, and add-on line items feed a reporting layer that separates expected, paid, cancelled, and add-on revenue while showing weekly, monthly, category, and top-item trends.',
      image: 'assets/revenue-dashboard.webp',
      alt: 'Revenue dashboard with operational revenue charts and metrics',
      benefits: ['See paid revenue separately from expected value','Track clinic-item add-ons without losing line-item detail','Use workflow data directly instead of rebuilding the report manually'],
      proof: 'Proof shown: headline metrics, weekly trend, monthly comparison, category revenue, and top-selling add-on items.'
    }
  };

  const journeyImg = $('#journey-image');
  const journeyImageButton = $('.journey-image');
  const journeyEyebrow = $('#journey-eyebrow');
  const journeyTitle = $('#journey-title');
  const journeyBody = $('#journey-body');
  const journeyBenefits = $('#journey-benefits');
  const journeyProof = $('#journey-proof');
  $$('.journey-tab').forEach(tab => tab.addEventListener('click', () => {
    const data = journeyData[tab.dataset.step];
    $$('.journey-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
    tab.classList.add('active'); tab.setAttribute('aria-selected','true');
    journeyImg.style.opacity = '0';
    setTimeout(() => {
      journeyImg.src = data.image; journeyImg.alt = data.alt;
      journeyImageButton.dataset.image = data.image; journeyImageButton.dataset.title = data.title;
      journeyEyebrow.textContent = data.eyebrow; journeyTitle.textContent = data.title; journeyBody.textContent = data.body;
      journeyBenefits.innerHTML = data.benefits.map(x => `<li>${x}</li>`).join('');
      journeyProof.textContent = data.proof;
      journeyImg.style.opacity = '1';
    }, 160);
  }));

  const workflowDetails = {
    booking: {
      kicker: 'WORKFLOW 01 · CLIENT BOOKING',
      summary: 'Turn a website or social-media booking request into a validated appointment—without asking staff to re-enter the same information.',
      description: 'This workflow receives the booking form, cleans and validates the submitted details, checks clinic operating rules and Google Calendar availability, then creates the connected client, pet, appointment, expected-revenue, Calendar, email, Slack, and log records only after the request passes validation.',
      flow: ['Booking form','Input validation','Clinic-rule check','Calendar conflict check','Connected records','Email + Slack + log'],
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
      flow: ['Secure link','Booking ID + token check','Reschedule / cancel request','Schedule revalidation','Calendar + database update','Email + Slack + log'],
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
      flow: ['Booking ID lookup','Visit + payment update','Add-on selection','Revenue + line item update','Inventory deduction','Low-stock alert + log'],
      benefits: [
        'Reduce manual edits across appointment, revenue, line-item, and inventory records.',
        'Standardize how completed visits, payments, notes, and add-on sales are recorded.',
        'Make inventory movement happen at the same time as the transaction—not hours or days later.',
        'Allow staff to use a simple portal without opening n8n or directly editing backend tables.'
      ],
      safeguard: 'Built-in controls: Booking ID lookup, item-price retrieval, quantity and stock checks, duplicate-processing protection, low-stock threshold detection, structured status updates, and workflow logging.'
    }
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
  let lastFocus = null;
  function openLightbox(btn) {
    lastFocus = btn;
    const detail = workflowDetails[btn.dataset.workflow];
    lightboxImage.src = btn.dataset.image;
    lightboxImage.alt = btn.dataset.title || 'Project screenshot';
    lightboxTitle.textContent = btn.dataset.title || 'Project Screenshot';
    lightboxKicker.textContent = detail?.kicker || 'PROJECT PROOF';
    lightboxPanel.classList.toggle('has-details', !!detail);
    lightboxDetails.hidden = !detail;
    if (detail) {
      lightboxSummaryTitle.textContent = detail.summary;
      lightboxDescription.textContent = detail.description;
      lightboxFlow.innerHTML = detail.flow.map((step, index) => `<span>${step}</span>${index < detail.flow.length - 1 ? '<i>→</i>' : ''}`).join('');
      lightboxBenefits.innerHTML = detail.benefits.map(item => `<li>${item}</li>`).join('');
      lightboxSafeguard.textContent = detail.safeguard;
    }
    lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    $('.modal-close', lightbox).focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    lastFocus?.focus();
  }
  $$('.js-lightbox').forEach(btn => btn.addEventListener('click', () => openLightbox(btn)));
  $$('.js-close-modal').forEach(btn => btn.addEventListener('click', closeLightbox));

  const videoModal = $('#video-modal');
  const videoEmbed = $('#video-embed');
  const videoPending = $('#video-pending');
  const videoExternal = $('#video-external');
  let videoLastFocus = null;
  const normalizeVideo = raw => {
    if (!raw) return null;
    try {
      const url = new URL(raw, window.location.href);
      if (url.hostname.includes('youtube.com')) {
        const id = url.searchParams.get('v');
        return id ? { embed:`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`, external:raw, type:'iframe' } : { external:raw, type:'external' };
      }
      if (url.hostname === 'youtu.be') return { embed:`https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=1&rel=0`, external:raw, type:'iframe' };
      if (url.hostname.includes('player.mediadelivery.net')) {
        url.searchParams.set('autoplay', 'false');
        url.searchParams.set('muted', 'false');
        url.searchParams.set('preload', 'true');
        url.searchParams.set('responsive', 'true');
        return { embed:url.href, external:url.href, type:'iframe' };
      }
      if (url.hostname.includes('vimeo.com')) {
        const id = url.pathname.split('/').filter(Boolean).pop();
        return { embed:`https://player.vimeo.com/video/${id}?autoplay=1`, external:raw, type:'iframe' };
      }
      if (/\.(mp4|webm)(\?|$)/i.test(url.href)) return { embed:url.href, external:raw, type:'video' };
      return { external:raw, type:'external' };
    } catch { return null; }
  };
  function openVideo(btn) {
    videoLastFocus = btn;
    const video = normalizeVideo(config.fullVideoUrl);
    videoEmbed.querySelectorAll('iframe,video').forEach(el => el.remove());
    videoPending.hidden = !!video;
    videoExternal.hidden = !video?.external;
    if (video?.external) videoExternal.href = video.external;
    if (video?.type === 'iframe') {
      const frame = document.createElement('iframe'); frame.src = video.embed; frame.title = 'Paws and Care automation technical walkthrough'; frame.loading = 'lazy'; frame.allow = 'accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen'; frame.allowFullscreen = true; videoEmbed.append(frame);
    } else if (video?.type === 'video') {
      const el = document.createElement('video'); el.src = video.embed; el.controls = true; el.autoplay = true; el.playsInline = true; videoEmbed.append(el);
    }
    videoModal.classList.add('open'); videoModal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; $('.modal-close', videoModal).focus();
  }
  function closeVideo() {
    videoModal.classList.remove('open'); videoModal.setAttribute('aria-hidden','true'); document.body.style.overflow='';
    videoEmbed.querySelectorAll('iframe,video').forEach(el => el.remove()); videoLastFocus?.focus();
  }
  $$('.js-open-video').forEach(btn => btn.addEventListener('click', () => openVideo(btn)));
  $$('.js-close-video').forEach(btn => btn.addEventListener('click', closeVideo));

  const email = config.email || 'Cyrusejeremias29@gmail.com';
  $$('.js-email-link').forEach(a => a.href = `mailto:${email}?subject=Clinic%20Automation%20Project%20Inquiry`);
  $$('.js-copy-email').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(email); } catch { const ta=document.createElement('textarea'); ta.value=email; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    toast.textContent = `${email} copied to clipboard.`; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2300);
  }));
  if (config.ghlPortfolioUrl) $$('.js-ghl-link').forEach(a => a.href = config.ghlPortfolioUrl);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (lightbox.classList.contains('open')) closeLightbox(); if (videoModal.classList.contains('open')) closeVideo(); }
  });
})();
