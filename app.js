/* =====================================================================
   WorldBuilding — Main Interactive UI Controller (app.js)
   - All 8 services with bespoke brown & cream 3D SVG artwork
   - True cursor-tracked 3D hover tilt on every button & card
   - Theme switcher (Espresso ↔ Cream), Poster/Grid toggle, Process Cube,
     Service Detail Modal, Animated Counters, Contact Form & Chips
   ===================================================================== */
(() => {
  // Bespoke brown & cream isometric SVG illustrations matching every service in the poster
  const ICONS = {
    phone: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect x="21" y="7" width="38" height="66" rx="8" fill="#4f2f1d" stroke="#f0d9bc" stroke-width="2.4"/>
        <rect x="25" y="13" width="30" height="50" rx="4" fill="#23130b"/>
        <rect x="33" y="9.5" width="14" height="2.6" rx="1.3" fill="#c99a6e"/>
        <rect x="28.5" y="17.5" width="10.5" height="10.5" rx="3" fill="#f3e1ca"/>
        <rect x="41" y="17.5" width="10.5" height="10.5" rx="3" fill="#c99a6e"/>
        <rect x="28.5" y="30.5" width="10.5" height="10.5" rx="3" fill="#a8744c"/>
        <rect x="41" y="30.5" width="10.5" height="10.5" rx="3" fill="#e5c8a3"/>
        <path d="M32 49h16M32 54h10" stroke="#c99a6e" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="40" cy="67.5" r="2.2" fill="#e3c9ab"/>
      </svg>`,
    laptop: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect x="13" y="14" width="54" height="36" rx="5" fill="#3a2214" stroke="#f2dec4" stroke-width="2.4"/>
        <rect x="17" y="18" width="46" height="28" rx="2.5" fill="#1d1009"/>
        <path d="M31 26l-7 6 7 6M49 26l7 6-7 6M42 24l-4 16" stroke="#e8c9a4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M6 55h68l-6 9H12l-6-9z" fill="#c99a6e" stroke="#f7e8d6" stroke-width="2"/>
        <rect x="33" y="55" width="14" height="3.2" rx="1.5" fill="#3b2316"/>
      </svg>`,
    marketing: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <path d="M16 32l34-14v30L16 36v-4z" fill="#e9cfb0" stroke="#3a2215" stroke-width="2"/>
        <rect x="12" y="29" width="8" height="11" rx="3" fill="#9c6a43" stroke="#f6e7d4" stroke-width="1.8"/>
        <path d="M22 39l4 13h7l-4-11" fill="#7d5036" stroke="#f6e7d4" stroke-width="1.6"/>
        <path d="M55 24c4 3 4 15 0 18M61 19c7 6 7 22 0 28" stroke="#c99a6e" stroke-width="3" stroke-linecap="round"/>
        <rect x="14" y="59" width="10" height="11" rx="2" fill="#8b5a38"/>
        <rect x="29" y="53" width="10" height="17" rx="2" fill="#b47e54"/>
        <rect x="44" y="47" width="10" height="23" rx="2" fill="#d9b289"/>
        <path d="M12 56l18-10 14 4 18-14m0 0h-8m8 0v8" stroke="#fff3e3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    sco: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <path d="M23 48h36c8 0 13-5 13-12 0-6-4-11-10-12-2-9-10-14-19-14-10 0-18 7-20 16-7 1-13 6-13 13 0 6 5 9 13 9z" fill="url(#scoGrad)" stroke="#f6e7d4" stroke-width="2.2"/>
        <defs>
          <linearGradient id="scoGrad" x1="12" y1="10" x2="68" y2="50" gradientUnits="userSpaceOnUse">
            <stop stop-color="#d9b289"/><stop offset="1" stop-color="#6b4128"/>
          </linearGradient>
        </defs>
        <text x="40" y="36" text-anchor="middle" fill="#23130b" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="14">SCO</text>
        <path d="M40 48v13M26 48v9l-8 5M54 48v9l8 5" stroke="#e3c9ab" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="40" cy="64" r="4.5" fill="#f3dfc7" stroke="#523221" stroke-width="2"/>
        <circle cx="17" cy="63" r="4" fill="#c99a6e" stroke="#523221" stroke-width="2"/>
        <circle cx="63" cy="63" r="4" fill="#c99a6e" stroke="#523221" stroke-width="2"/>
      </svg>`,
    ecommerce: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <path d="M10 18h10l7 32h34l6-22H23" stroke="#f3e1ca" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M27 28h39l-5 19H27V28z" fill="rgba(201,154,110,0.4)"/>
        <rect x="36" y="13" width="18" height="17" rx="3" fill="#c99a6e" stroke="#fff2e2" stroke-width="2"/>
        <path d="M41 13v-2a4 4 0 018 0v2" stroke="#fff2e2" stroke-width="2" stroke-linecap="round"/>
        <circle cx="31" cy="60" r="6" fill="#4f2f1d" stroke="#f3e1ca" stroke-width="2.6"/>
        <circle cx="56" cy="60" r="6" fill="#4f2f1d" stroke="#f3e1ca" stroke-width="2.6"/>
      </svg>`,
    staticWeb: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="54" height="42" rx="6" fill="#f2e1cb" stroke="#5d3822" stroke-width="2.4"/>
        <rect x="8" y="14" width="54" height="11" rx="5" fill="#5d3822"/>
        <circle cx="15" cy="19.5" r="2" fill="#f2e1cb"/>
        <circle cx="22" cy="19.5" r="2" fill="#c99a6e"/>
        <circle cx="29" cy="19.5" r="2" fill="#9c6a43"/>
        <rect x="14" y="31" width="18" height="18" rx="3" fill="#c99a6e"/>
        <path d="M16 46l5-6 4 4 4-6 3 8H16z" fill="#3b2316"/>
        <path d="M36 33h19M36 39h15M36 45h11" stroke="#6f452b" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="58" cy="54" r="14" fill="#4a2c1b" stroke="#f6e7d4" stroke-width="2.2"/>
        <ellipse cx="58" cy="54" rx="6" ry="13" stroke="#e3c9ab" stroke-width="1.8"/>
        <path d="M45 54h26M48 48h20M48 60h20" stroke="#e3c9ab" stroke-width="1.4"/>
      </svg>`,
    htmlDoc: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <path d="M18 8h31l15 15v47a4 4 0 01-4 4H18a4 4 0 01-4-4V12a4 4 0 014-4z" fill="#f7ebdb" stroke="#5d3822" stroke-width="2.4"/>
        <path d="M49 8v15h15" fill="#c99a6e" stroke="#5d3822" stroke-width="2" stroke-linejoin="round"/>
        <rect x="10" y="31" width="52" height="17" rx="4" fill="#4b2d1b" stroke="#e8ccb0" stroke-width="1.6"/>
        <text x="36" y="43.5" text-anchor="middle" fill="#fdf6ec" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="12" letter-spacing="1.2">HTML</text>
        <path d="M29 56l-6 5 6 5M43 56l6 5-6 5M38 54l-4 14" stroke="#6f452b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    software: `
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect x="8" y="16" width="48" height="33" rx="5" fill="#3a2214" stroke="#f2dec4" stroke-width="2.4"/>
        <rect x="12" y="20" width="40" height="25" rx="2" fill="#1c0f08"/>
        <path d="M24 27l-6 5.5 6 5.5M40 27l6 5.5-6 5.5M34 25l-4 15" stroke="#e6c8a4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4 54h56l-5 8H9l-5-8z" fill="#c99a6e" stroke="#f7e8d6" stroke-width="2"/>
        <g transform="translate(57,50)">
          <circle cx="0" cy="0" r="14" fill="#6d432b" stroke="#f7e8d6" stroke-width="2"/>
          <path d="M-3-18h6l1 4 4 2 3-2 4 4-2 3 2 4 4 1v6l-4 1-2 4 2 3-4 4-3-2-4 2-1 4h-6l-1-4-4-2-3 2-4-4 2-3-2-4-4-1v-6l4-1 2-4-2-3 4-4 3 2 4-2z" fill="#d9b289" stroke="#3b2316" stroke-width="1.5" transform="scale(0.8)"/>
          <circle cx="0" cy="0" r="6" fill="#23130b" stroke="#f7e8d6" stroke-width="1.8"/>
        </g>
      </svg>`,
  };

  // All 8 WorldBuilding services (faithful to uploaded poster, rebranded for WorldBuilding)
  const SERVICES = [
    {
      id: 'app-dev',
      title: 'App Development',
      tagline: 'Innovative Mobile Apps for Your Ideas',
      category: 'development',
      badge: 'Mobile',
      icon: ICONS.phone,
      short: 'Native-feel iOS and Android applications engineered with responsive gestures, offline sync, and clean UX.',
      details: 'From MVP prototypes to full-scale consumer apps, WorldBuilding turns product ideas into fast, resilient mobile experiences crafted for retention.',
      deliverables: [
        'Cross-platform iOS & Android app architecture',
        'Interactive UI prototypes with smooth micro-motion',
        'Secure API, push notification & auth integration',
        'App Store & Play Store deployment readiness',
      ],
      stack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'REST / GraphQL'],
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      tagline: 'Modern & Responsive Web Solutions',
      category: 'development',
      badge: 'Web Apps',
      icon: ICONS.laptop,
      short: 'Tailored web platforms combining tactile 3D aesthetics, accessibility, and rock-solid performance on every screen.',
      details: 'We architect modern full-stack web experiences designed for speed, scalability, and rich brand storytelling with effortless content updates.',
      deliverables: [
        'Responsive design systems across mobile to widescreen',
        'Full-stack web apps with dashboards & portals',
        'Core Web Vitals optimization & accessibility',
        'Automated CI/CD & cloud hosting setup',
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      tagline: 'Grow Your Brand Online',
      category: 'growth',
      badge: 'Growth',
      icon: ICONS.marketing,
      short: 'Data-guided campaigns, brand positioning, and conversion funnels that turn attention into loyal customers.',
      details: 'Amplify your brand voice with cohesive creative direction, social campaigns, paid acquisition, and transparent analytics reporting.',
      deliverables: [
        'Channel strategy & brand messaging framework',
        'Paid search & social campaign management',
        'Landing page conversion rate optimization',
        'Monthly ROI dashboards & audience insights',
      ],
      stack: ['Analytics', 'Content Strategy', 'CRO', 'Social Ads', 'Email Flows'],
    },
    {
      id: 'sco',
      title: 'SCO',
      tagline: 'Smart Solutions for Your Business',
      category: 'growth',
      badge: 'Optimization',
      icon: ICONS.sco,
      short: 'Smart Cloud & Search Optimization systems linking visibility, infrastructure, and actionable business intelligence.',
      details: 'Our SCO suite unifies cloud architecture optimization, technical search readiness, and smart automation so your digital ecosystem runs lean and ranks high.',
      deliverables: [
        'Cloud workflow & infrastructure optimization',
        'Technical SEO & structured schema setup',
        'Connected API & data pipeline automation',
        'Continuous performance & uptime monitoring',
      ],
      stack: ['Technical SEO', 'Cloud Ops', 'Automation', 'Schema', 'Telemetry'],
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce',
      tagline: 'Your Online Store, Our Expertise',
      category: 'growth',
      badge: 'Commerce',
      icon: ICONS.ecommerce,
      short: 'High-converting online storefronts with effortless carts, inventory sync, and trusted checkout experiences.',
      details: 'Launch or scale a warm, boutique-quality digital store built to showcase products beautifully and simplify every step from browse to checkout.',
      deliverables: [
        'Custom storefront UI & interactive product views',
        'Secure payment gateway & tax/shipping setup',
        'Inventory, order tracking & customer accounts',
        'Abandoned cart recovery & upsell flows',
      ],
      stack: ['Shopify', 'Custom Carts', 'Stripe', 'Headless CMS', 'Analytics'],
    },
    {
      id: 'static-web',
      title: 'Static Website',
      tagline: 'Fast. Simple. Static.',
      category: 'web',
      badge: 'Lightning',
      icon: ICONS.staticWeb,
      short: 'Ultra-fast brochures, portfolios, and landing pages engineered for instant loading and effortless hosting.',
      details: 'Static websites deliver unbeatable security, near-zero maintenance, and crisp global delivery across CDNs — ideal for launches and studios.',
      deliverables: [
        'Bespoke multi-section responsive page layouts',
        'SEO metadata & social preview cards',
        'Zero-bloat image & asset optimization',
        'One-click deployment to global edge CDNs',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Edge CDN', 'OpenGraph'],
    },
    {
      id: 'static-html',
      title: 'Static',
      tagline: 'Lightweight. Reliable. Efficient.',
      category: 'web',
      badge: 'HTML',
      icon: ICONS.htmlDoc,
      short: 'Hand-crafted semantic HTML packages built to stay nimble, accessible, and dependency-free for years.',
      details: 'Clean, modular HTML/CSS/JS builds that load instantaneously even on low-bandwidth connections, perfect for documentation, microsites, and embeds.',
      deliverables: [
        'W3C-clean semantic HTML5 markup',
        'Modular CSS variables & responsive grids',
        'Vanilla JS interactive controls & animations',
        'Portable archive ready for any web server',
      ],
      stack: ['Semantic HTML', 'Modern CSS', 'Vanilla JS', 'WCAG AA', 'SVG'],
    },
    {
      id: 'software-dev',
      title: 'Software Development',
      tagline: 'Scalable Software for a Smarter Tomorrow',
      category: 'development',
      badge: 'Enterprise',
      icon: ICONS.software,
      short: 'Bespoke business software, internal tools, and API ecosystems architected for long-term reliability and scale.',
      details: 'WorldBuilding partners with growing teams to design, build, and maintain mission-critical software tailored to exact operational workflows.',
      deliverables: [
        'Custom backend APIs, databases & microservices',
        'Internal workflow automation & admin consoles',
        'Automated test suites & security reviews',
        'Documentation, onboarding & long-term support',
      ],
      stack: ['PostgreSQL', 'Node.js', 'Python', 'Docker', 'Cloud APIs'],
    },
  ];

  const PROCESS_STEPS = [
    {
      phase: 'Phase 01 · Blueprint',
      title: 'Discovery & Strategy Mapping',
      desc: 'We audit your goals, audience, and existing infrastructure to draft a crisp architectural roadmap before a single line of code is written.',
      bullets: [
        'Stakeholder workshops & goal alignment',
        'Technical feasibility & stack selection',
        'Milestone plan with transparent timelines',
      ],
      rot: 'rotateX(-18deg) rotateY(12deg)',
    },
    {
      phase: 'Phase 02 · Sculpt',
      title: '3D UI & Experience Design',
      desc: 'We craft tactile brown-and-cream interface systems, interactive prototypes, and motion rules so your brand feels unmistakably elevated.',
      bullets: [
        'Wireframes, visual language & color tokens',
        'Interactive 3D hover & transition prototyping',
        'Responsive layouts verified from phone to desktop',
      ],
      rot: 'rotateX(-18deg) rotateY(-78deg)',
    },
    {
      phase: 'Phase 03 · Engineer',
      title: 'Clean Code & Integration',
      desc: 'Our engineers build modular components, APIs, e-commerce flows, and lightweight static sites with strict quality checks.',
      bullets: [
        'Accessible, maintainable component architecture',
        'Payment, analytics & cloud service wiring',
        'Cross-browser performance & security testing',
      ],
      rot: 'rotateX(-18deg) rotateY(-168deg)',
    },
    {
      phase: 'Phase 04 · Launch',
      title: 'Deployment & Continuous Growth',
      desc: 'We ship smoothly, monitor real-world performance, and partner with you on SCO and digital marketing to compound results.',
      bullets: [
        'Zero-downtime global CDN & cloud launch',
        'Search optimization & analytics dashboards',
        'Proactive updates & dedicated 24/7 support',
      ],
      rot: 'rotateX(-18deg) rotateY(-258deg)',
    },
  ];

  // Hydrate Service Cards
  const servicesGrid = document.getElementById('servicesGrid');
  const serviceChips = document.getElementById('serviceChips');
  const selectedChips = new Set(['Web Development']);

  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map((svc, idx) => `
      <article class="service-card" data-id="${svc.id}" data-category="${svc.category}" data-slot="${idx}" data-tilt="card">
        <div class="card-inner">
          <div class="card-glare" aria-hidden="true"></div>
          <div class="card-top">
            <div class="card-icon-box">${svc.icon}</div>
            <span class="card-badge">${svc.badge}</span>
          </div>
          <div class="card-copy">
            <h3 class="card-title">${svc.title}</h3>
            <p class="card-tagline">${svc.tagline}</p>
            <p class="card-desc">${svc.short}</p>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-3d btn-3d-card btn-3d-sm" data-open-service="${svc.id}" data-tilt="button">
              <span class="btn-3d-face">
                <span>Explore 3D Details</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </span>
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // Hydrate Contact Service Chips
  if (serviceChips) {
    serviceChips.innerHTML = SERVICES.map((svc) => `
      <button type="button" class="service-chip ${selectedChips.has(svc.title) ? 'is-selected' : ''}" data-chip="${svc.title}">
        ${svc.title}
      </button>
    `).join('');

    serviceChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.service-chip');
      if (!chip) return;
      const name = chip.dataset.chip;
      if (selectedChips.has(name)) {
        selectedChips.delete(name);
        chip.classList.remove('is-selected');
      } else {
        selectedChips.add(name);
        chip.classList.add('is-selected');
      }
    });
  }

  // ===================================================================
  // Cursor-Tracked 3D Tilt & Specular Highlight for Buttons & Cards
  // ===================================================================
  function bindTiltElements() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    document.querySelectorAll('[data-tilt]').forEach((el) => {
      if (el.dataset.tiltBound === '1') return;
      el.dataset.tiltBound = '1';

      const mode = el.dataset.tilt;
      const maxAngle = mode === 'button' ? 14 : mode === 'card' ? 8 : 3.5;

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 2 * maxAngle;
        const ry = (px - 0.5) * 2 * maxAngle;

        el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });

      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--gx', '50%');
        el.style.setProperty('--gy', '35%');
      });
    });
  }

  bindTiltElements();

  // ===================================================================
  // Theme Switcher (Rich Espresso Brown ↔ Warm Cream Day)
  // ===================================================================
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(next) {
    const normalized = next === 'cream' ? 'cream' : 'espresso';
    document.documentElement.setAttribute('data-theme', normalized);
    if (themeIcon) themeIcon.textContent = normalized === 'espresso' ? '☀' : '☾';
    if (themeLabel) themeLabel.textContent = normalized === 'espresso' ? 'Cream' : 'Espresso';
    if (window.WorldScene) window.WorldScene.setTheme(normalized);
    try { localStorage.setItem('wb_theme', normalized); } catch (_) {}
  }

  try {
    const saved = localStorage.getItem('wb_theme');
    if (saved === 'cream' || saved === 'espresso') applyTheme(saved);
  } catch (_) {}

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'espresso' ? 'cream' : 'espresso';
      applyTheme(next);
      showToast(next === 'cream' ? 'Switched to Warm Cream theme' : 'Switched to Rich Espresso theme');
    });
  }

  // 3D Orbit Toggle Button
  const spinToggleBtn = document.getElementById('spinToggleBtn');
  const spinText = document.getElementById('spinText');
  if (spinToggleBtn) {
    spinToggleBtn.addEventListener('click', () => {
      if (!window.WorldScene) return;
      const active = window.WorldScene.toggleOrbit();
      if (spinText) spinText.textContent = active ? '3D Orbit: On' : '3D Orbit: Off';
      showToast(active ? '3D orbital motion resumed' : '3D orbital motion paused');
    });
  }

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===================================================================
  // Service Category Filter & Poster/Grid Layout Toggle
  // ===================================================================
  const filterButtons = document.querySelectorAll('[data-filter]');
  const layoutToggleBtn = document.getElementById('layoutToggleBtn');
  const layoutToggleLabel = document.getElementById('layoutToggleLabel');
  let isPosterLayout = true;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (!servicesGrid) return;
      servicesGrid.classList.toggle('is-filtered', filter !== 'all');
      servicesGrid.classList.toggle('is-poster', filter === 'all' && isPosterLayout);

      servicesGrid.querySelectorAll('.service-card').forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  if (layoutToggleBtn && servicesGrid) {
    layoutToggleBtn.addEventListener('click', () => {
      isPosterLayout = !isPosterLayout;
      const isFiltered = servicesGrid.classList.contains('is-filtered');
      if (!isFiltered) {
        servicesGrid.classList.toggle('is-poster', isPosterLayout);
      }
      if (layoutToggleLabel) {
        layoutToggleLabel.textContent = isPosterLayout ? 'Poster Layout' : 'Grid Layout';
      }
      showToast(isPosterLayout ? 'Poster showcase layout active' : 'Balanced 3-column grid active');
    });
  }

  // ===================================================================
  // Interactive 3D Process Cube & Stage Switcher
  // ===================================================================
  const stepButtons = document.querySelectorAll('[data-step]');
  const processCube = document.getElementById('processCube');
  const processPhase = document.getElementById('processPhase');
  const processTitle = document.getElementById('processTitle');
  const processDesc = document.getElementById('processDesc');
  const processList = document.getElementById('processList');

  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.step);
      const data = PROCESS_STEPS[idx];
      if (!data) return;

      stepButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (processCube) processCube.style.transform = data.rot;
      if (processPhase) processPhase.textContent = data.phase;
      if (processTitle) processTitle.textContent = data.title;
      if (processDesc) processDesc.textContent = data.desc;
      if (processList) {
        processList.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
      }
    });
  });

  // ===================================================================
  // Service Detail 3D Modal
  // ===================================================================
  const modal = document.getElementById('serviceModal');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openServiceModal(id) {
    const svc = SERVICES.find((s) => s.id === id);
    if (!svc || !modal || !modalBody) return;

    modalBody.innerHTML = `
      <div class="modal-header">
        <div class="card-icon-box">${svc.icon}</div>
        <div>
          <span class="card-badge">${svc.badge}</span>
          <h3 class="modal-title" id="modalTitle">${svc.title}</h3>
          <p class="modal-tagline">${svc.tagline}</p>
        </div>
      </div>
      <p class="modal-desc">${svc.details}</p>
      <div class="modal-subhead">Key Deliverables</div>
      <ul class="modal-list">
        ${svc.deliverables.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <div class="modal-subhead">Capabilities &amp; Stack</div>
      <div class="modal-tags">
        ${svc.stack.map((t) => `<span class="modal-tag">${t}</span>`).join('')}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-3d btn-3d-cream" data-request-service="${svc.title}" data-tilt="button">
          <span class="btn-3d-face">
            <span>Request ${svc.title}</span>
            <span class="btn-arrow" aria-hidden="true">→</span>
          </span>
        </button>
        <button type="button" class="btn-3d btn-3d-outline" data-close-modal data-tilt="button">
          <span class="btn-3d-face">Close</span>
        </button>
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    bindTiltElements();

    const reqBtn = modalBody.querySelector('[data-request-service]');
    if (reqBtn) {
      reqBtn.addEventListener('click', () => {
        const title = reqBtn.dataset.requestService;
        selectedChips.add(title);
        document.querySelectorAll('.service-chip').forEach((chip) => {
          if (chip.dataset.chip === title) chip.classList.add('is-selected');
        });
        closeModal();
        const contact = document.getElementById('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
        showToast(`${title} added to your project brief`);
      });
    }

    const cancelBtn = modalBody.querySelector('[data-close-modal]');
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (servicesGrid) {
    servicesGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-service]');
      if (btn) {
        openServiceModal(btn.dataset.openService);
      }
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // ===================================================================
  // Animated Stat Counters on Scroll
  // ===================================================================
  const metricValues = document.querySelectorAll('.metric-value[data-count]');
  if ('IntersectionObserver' in window && metricValues.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    }, { threshold: 0.45 });

    metricValues.forEach((el) => observer.observe(el));
  }

  // ===================================================================
  // Contact Form Handling
  // ===================================================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value.trim();
      const email = document.getElementById('clientEmail')?.value.trim();
      const message = document.getElementById('clientMessage')?.value.trim();

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        if (formStatus) formStatus.textContent = 'Please complete your name, a valid email, and a short brief.';
        showToast('Please fill in all required fields');
        return;
      }

      const chosen = Array.from(selectedChips);
      const summary = chosen.length ? chosen.join(', ') : 'General Inquiry';
      if (formStatus) {
        formStatus.textContent = `Thanks, ${name}! Your WorldBuilding brief (${summary}) is queued.`;
      }
      showToast('Project request sent to WorldBuilding!');
      contactForm.reset();
    });
  }

  // Toast helper
  let toastTimer = null;
  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Footer year
  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());
})();
