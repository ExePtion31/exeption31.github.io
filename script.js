(() => {
  'use strict';

  /* ========================================================================
     1. BILINGUAL DICTIONARY (ES / EN)
     ======================================================================== */
  const I18N = {
    es: {
      'nav.about': 'Perfil',
      'nav.experience': 'Experiencia',
      'nav.stack': 'Stack',
      'nav.education': 'Formación',
      'nav.contact': 'Contacto',
      'actions.cvShort': 'CV',
      'actions.exportCv': 'Descargar CV (PDF)',
      'actions.copy': 'Copiar',
      'hero.badge': 'Software Engineer SSr en Mercado Libre',
      'hero.title': 'Construyo backends que escalan y <span>plataformas cloud-native.</span>',
      'hero.desc': 'Soy Giovanni Baquero, ingeniero de software en Bogotá con más de 5 años creando sistemas en producción. Hoy evoluciono plataformas de despliegue en Mercado Libre, tras cuatro años diseñando arquitecturas serverless en AWS para Banco de Occidente.',
      'hero.ctaExp': 'Ver experiencia',
      'hero.copyEmail': 'Copiar email',
      'pass.role': 'Software Engineer SSr',
      'pass.expLabel': 'EXPERIENCIA',
      'pass.expVal': '5+ años',
      'pass.specLabel': 'POSGRADOS',
      'pass.specVal': 'Seguridad & PM',
      'pass.locLabel': 'BASE',
      'pass.flipFront': 'Girar credencial',
      'pass.directTag': 'CONTACTO RÁPIDO',
      'pass.phoneLabel': 'MÓVIL',
      'pass.profilesLabel': 'PERFILES',
      'pass.verifiedLabel': 'CREDENCIALES ACADÉMICAS',
      'pass.verifiedText': 'Ing. de Software · Esp. Seguridad Informática · Esp. Gestión de Proyectos IT',
      'pass.flipBack': 'Volver ↺',
      'pass.hint': 'Mueve el cursor o haz clic en la credencial',
      'bento.k1': '01 · IMPACTO',
      'bento.k3': '03 · DIFERENCIAL',
      'bento.k4': '04 · CALIDAD',
      'bento.b1Title': '5+ años en producción real',
      'bento.b1Desc': 'Progresión constante desde semillero en banca hasta Software Engineer SSr en Mercado Libre, construyendo servicios críticos de alta disponibilidad.',
      'bento.b2Title': 'Cloud-Native & AWS Serverless',
      'bento.b2Desc': 'Java, TypeScript, Docker, balanceo de carga y ecosistema serverless AWS (Lambda, API Gateway, Step Functions, DynamoDB, Terraform).',
      'bento.b3Title': 'Seguridad & Visión de Proyecto',
      'bento.b3Desc': 'Ingeniería de Software respaldada por dos especializaciones: Seguridad Informática y Gestión de Proyectos IT.',
      'bento.b4Title': 'Clean Code & Entrega Continua',
      'bento.b4Desc': 'Arquitectura Limpia, observabilidad, pruebas unitarias con JUnit y Jasmine, y pipelines automatizados en Jenkins y CircleCI.',
      'exp.eyebrow': 'EXPERIENCIA PROFESIONAL',
      'exp.title': 'Dónde he construido y escalado',
      'exp.filterAll': 'Todo',
      'exp.bogota': 'Bogotá, Colombia',
      'exp.current': 'Actual',
      'exp.meliPeriod': 'Nov 2025 — Presente',
      'exp.meliSummary': 'Backend Developer enfocado en el desarrollo, optimización y evolución de plataformas de despliegue cloud-native a gran escala, asegurando alta disponibilidad, escalabilidad y confiabilidad operativa.',
      'exp.meliB1': 'Diseño y construcción de soluciones backend distribuidas integradas con balanceo de carga y entornos de orquestación de contenedores.',
      'exp.meliB2': 'Desarrollo principal en Java y TypeScript, junto con contribuciones en componentes frontend específicos en React.',
      'exp.meliB3': 'Entornos locales y pruebas consistentes con producción usando Docker, aplicando Arquitectura Limpia, observabilidad y automatización.',
      'exp.bdoSubtitle': '4 años 1 mes · 2 promociones internas · Bogotá, Colombia',
      'exp.bdo1Title': 'Desarrollador Backend',
      'exp.bdo1Date': 'Oct 2022 — Oct 2025 · 3 años 1 mes',
      'exp.bdo1Desc': 'Diseño e implementación de servicios backend escalables en Java (Gradle) y TypeScript aplicando Clean Architecture y patrones de diseño. Arquitectura serverless en AWS (Lambda, API Gateway, Step Functions, S3, DynamoDB, IAM, Parameter Store), IaC con Terraform y Serverless Framework, pruebas con JUnit/Jasmine y CI/CD en Jenkins bajo SCRUM.',
      'exp.bdo2Title': 'Desarrollador Supernumerario · Tarjetas de Crédito',
      'exp.bdo2Date': 'Feb 2022 — Oct 2022 · 9 meses',
      'exp.bdo2Desc': 'Apoyo directo al equipo de Tarjetas de Crédito en desarrollo y mantenimiento backend serverless con AWS Lambda, API Gateway e IAM. Infraestructura automatizada con Terraform y Serverless Framework, Java/TypeScript, JUnit/Jasmine y pipelines en Jenkins y CircleCI.',
      'exp.bdo3Title': 'Desarrollador Semillero',
      'exp.bdo3Date': 'Oct 2021 — Feb 2022 · 5 meses',
      'exp.bdo3Desc': 'Implementación de soluciones serverless en AWS (Lambda, API Gateway, IAM), entornos reproducibles con Terraform, interfaces responsivas en Angular con TypeScript y entrega continua con Jenkins en equipos ágiles SCRUM.',
      'stack.eyebrow': 'STACK TECNOLÓGICO',
      'stack.title': 'Herramientas con las que construyo día a día',
      'stack.c1': 'Backend & Datos',
      'stack.c2': 'Cloud, AWS & Infra',
      'stack.c3': 'Arquitectura, Calidad & CI/CD',
      'stack.c4': 'Frontend & Tiempo Real',
      'repos.kicker': 'GITHUB · CÓDIGO PÚBLICO',
      'repos.title': 'Repositorios destacados',
      'repos.all': 'Ver 36+ repositorios',
      'repos.r1': 'Comunicación bidireccional en tiempo real usando Socket.IO, Node.js y TypeScript.',
      'repos.r2': 'Aplicación modular en TypeScript construida bajo arquitectura limpia y buenas prácticas.',
      'repos.r3': 'Este portafolio con credencial interactiva 3D en HTML5, CSS y JavaScript puro sin dependencias pesadas.',
      'edu.eyebrow': 'FORMACIÓN & CERTIFICACIONES',
      'edu.title': 'Ingeniería con respaldo en seguridad y gestión',
      'edu.academic': 'FORMACIÓN ACADÉMICA',
      'edu.certs': 'CERTIFICACIONES',
      'edu.d1': 'Inglés General (A1 – C1)',
      'edu.d1Date': '2025 — 2027 · En curso',
      'edu.d2': 'Especialista en Gestión de Proyectos IT',
      'edu.d2Date': 'Ago — Nov 2023',
      'edu.d3': 'Especialista en Seguridad Informática',
      'edu.d4': 'Ingeniería de Software',
      'edu.d5': 'Tecnología en Desarrollo de Software',
      'edu.c1': 'Universidad Java — Cero a Experto (+150 hrs)',
      'edu.c1Sub': 'Ecosistema Java, POO y fundamentos sólidos de backend.',
      'edu.c2Sub': 'Tipado estático para servicios y aplicaciones escalables.',
      'edu.c3': 'Socket.IO & Node.js — WebSockets en Vivo',
      'edu.c3Sub': 'Comunicación en tiempo real y arquitecturas orientadas a eventos.',
      'edu.c4Sub': 'Flujos colaborativos y control de versiones profesional.',
      'edu.c5': 'Introducción a SCRUM',
      'edu.c5Sub': 'Metodologías ágiles y entrega iterativa de valor.',
      'contact.eyebrow': 'CONTACTO',
      'contact.title': '¿Tienes un reto técnico o quieres conectar?',
      'contact.desc': 'Siempre abierto a conversar con equipos de ingeniería, reclutadores tech y colegas que disfruten construir software bien hecho.',
      'contact.cta': 'Enviar correo',
      'contact.phone': 'Teléfono',
      'contact.location': 'Ubicación',
      'footer.right': 'Bogotá, Colombia · exeption31.github.io',
      'toast.copied': 'Email copiado al portapapeles',
      'toast.lang': 'Idioma cambiado a Español'
    },
    en: {
      'nav.about': 'Profile',
      'nav.experience': 'Experience',
      'nav.stack': 'Stack',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'actions.cvShort': 'CV',
      'actions.exportCv': 'Download CV (PDF)',
      'actions.copy': 'Copy',
      'hero.badge': 'Software Engineer SSr at Mercado Libre',
      'hero.title': 'I build backends that scale and <span>cloud-native platforms.</span>',
      'hero.desc': 'I’m Giovanni Baquero, a Bogotá-based software engineer with 5+ years shipping production systems. Today I evolve large-scale deployment platforms at Mercado Libre, after four years architecting AWS serverless backends at Banco de Occidente.',
      'hero.ctaExp': 'View experience',
      'hero.copyEmail': 'Copy email',
      'pass.role': 'Software Engineer SSr',
      'pass.expLabel': 'EXPERIENCE',
      'pass.expVal': '5+ years',
      'pass.specLabel': 'POSTGRAD',
      'pass.specVal': 'Security & PM',
      'pass.locLabel': 'BASE',
      'pass.flipFront': 'Flip pass',
      'pass.directTag': 'QUICK CONTACT',
      'pass.phoneLabel': 'MOBILE',
      'pass.profilesLabel': 'PROFILES',
      'pass.verifiedLabel': 'ACADEMIC CREDENTIALS',
      'pass.verifiedText': 'B.S. Software Engineering · IT Security Specialist · IT Project Mgmt Specialist',
      'pass.flipBack': 'Flip back ↺',
      'pass.hint': 'Move cursor or click the pass to flip',
      'bento.k1': '01 · IMPACT',
      'bento.k3': '03 · EDGE',
      'bento.k4': '04 · QUALITY',
      'bento.b1Title': '5+ years in production',
      'bento.b1Desc': 'Continuous progression from banking trainee to Software Engineer SSr at Mercado Libre, shipping high-availability systems.',
      'bento.b2Title': 'Cloud-Native & AWS Serverless',
      'bento.b2Desc': 'Java, TypeScript, Docker, load balancing, and AWS serverless (Lambda, API Gateway, Step Functions, DynamoDB, Terraform).',
      'bento.b3Title': 'Security & Project Rigor',
      'bento.b3Desc': 'Software Engineering degree backed by two postgraduate specializations: IT Security and IT Project Management.',
      'bento.b4Title': 'Clean Code & CI/CD',
      'bento.b4Desc': 'Clean Architecture, observability, automated unit testing with JUnit & Jasmine, and continuous pipelines on Jenkins & CircleCI.',
      'exp.eyebrow': 'WORK EXPERIENCE',
      'exp.title': 'Where I’ve built and scaled',
      'exp.filterAll': 'All',
      'exp.bogota': 'Bogotá, Colombia',
      'exp.current': 'Current',
      'exp.meliPeriod': 'Nov 2025 — Present',
      'exp.meliSummary': 'Backend Developer focused on building, optimizing, and evolving large-scale cloud-native deployment platforms, ensuring high availability, scalability, and operational reliability.',
      'exp.meliB1': 'Design and build distributed backend services exposed through load balancing and integrated with container orchestration environments.',
      'exp.meliB2': 'Core backend development in Java and TypeScript, plus targeted frontend contributions in React.',
      'exp.meliB3': 'Production-consistent local testing and debugging with Docker, applying Clean Architecture, observability, and automation.',
      'exp.bdoSubtitle': '4 yrs 1 mo · 2 internal promotions · Bogotá, Colombia',
      'exp.bdo1Title': 'Backend Developer',
      'exp.bdo1Date': 'Oct 2022 — Oct 2025 · 3 yrs 1 mo',
      'exp.bdo1Desc': 'Designed and implemented scalable backend services in Java (Gradle) and TypeScript applying Clean Architecture and design patterns. Built AWS serverless workflows (Lambda, API Gateway, Step Functions, S3, DynamoDB, IAM, Parameter Store), Terraform & Serverless Framework IaC, JUnit/Jasmine unit tests, and Jenkins CI/CD under SCRUM.',
      'exp.bdo2Title': 'Backend Developer (Supernumerario) · Credit Cards',
      'exp.bdo2Date': 'Feb 2022 — Oct 2022 · 9 mos',
      'exp.bdo2Desc': 'Supported the Credit Cards engineering team building secure AWS serverless backends with Lambda, API Gateway, and IAM. Automated IaC via Terraform & Serverless Framework, Java/TypeScript, JUnit/Jasmine testing, and Jenkins & CircleCI pipelines.',
      'exp.bdo3Title': 'Junior Trainee Developer',
      'exp.bdo3Date': 'Oct 2021 — Feb 2022 · 5 mos',
      'exp.bdo3Desc': 'Built AWS serverless services (Lambda, API Gateway, IAM), reproducible Terraform infrastructure, responsive Angular & TypeScript interfaces, and continuous delivery with Jenkins under agile SCRUM.',
      'stack.eyebrow': 'TECH STACK',
      'stack.title': 'Tools I ship with every day',
      'stack.c1': 'Backend & Data',
      'stack.c2': 'Cloud, AWS & Infra',
      'stack.c3': 'Architecture, Quality & CI/CD',
      'stack.c4': 'Frontend & Real-Time',
      'repos.kicker': 'GITHUB · OPEN SOURCE',
      'repos.title': 'Selected repositories',
      'repos.all': 'View 36+ repositories',
      'repos.r1': 'Real-time bidirectional communication built with Socket.IO, Node.js, and TypeScript.',
      'repos.r2': 'Modular TypeScript application structured with Clean Architecture and software craftsmanship.',
      'repos.r3': 'This portfolio featuring an interactive 3D Dev Pass crafted in pure HTML5, CSS, and Vanilla JS.',
      'edu.eyebrow': 'EDUCATION & CERTIFICATIONS',
      'edu.title': 'Engineering backed by security and project leadership',
      'edu.academic': 'EDUCATION',
      'edu.certs': 'CERTIFICATIONS',
      'edu.d1': 'General English (A1 – C1)',
      'edu.d1Date': '2025 — 2027 · In progress',
      'edu.d2': 'IT Project Management Specialist',
      'edu.d2Date': 'Aug — Nov 2023',
      'edu.d3': 'IT Security Specialist',
      'edu.d4': 'B.S. in Software Engineering',
      'edu.d5': 'Associate Degree in Software Development',
      'edu.c1': 'Java University — Zero to Expert (+150 hrs)',
      'edu.c1Sub': 'Deep Java ecosystem, OOP, and solid backend engineering fundamentals.',
      'edu.c2Sub': 'Static typing for scalable backend services and applications.',
      'edu.c3': 'Socket.IO & Node.js — Live WebSockets',
      'edu.c3Sub': 'Real-time communication and event-driven architectures.',
      'edu.c4Sub': 'Collaborative branching workflows and version control.',
      'edu.c5': 'Introduction to SCRUM',
      'edu.c5Sub': 'Agile methodologies and iterative value delivery.',
      'contact.eyebrow': 'CONTACT',
      'contact.title': 'Have a technical challenge or want to connect?',
      'contact.desc': 'Always open to conversations with engineering teams, tech recruiters, and builders who care about great software.',
      'contact.cta': 'Send email',
      'contact.phone': 'Phone',
      'contact.location': 'Location',
      'footer.right': 'Bogotá, Colombia · exeption31.github.io',
      'toast.copied': 'Email copied to clipboard',
      'toast.lang': 'Language switched to English'
    }
  };

  let currentLang = 'es';
  let toastTimer;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  /* ========================================================================
     2. TOAST, CLOCK, COPY & LANGUAGE
     ======================================================================== */
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
  }

  function updateClock() {
    const el = $('#bogotaClock');
    if (!el) return;
    try {
      const time = new Intl.DateTimeFormat('es-CO', {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      el.textContent = `Bogotá · ${time}`;
    } catch {
      el.textContent = 'Bogotá · UTC-5';
    }
  }

  function copyToClipboard(text) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(fallback);
    } else {
      fallback();
    }
    showToast(I18N[currentLang]['toast.copied']);
  }

  function setLanguage(lang, notify = false) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    $$('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    const btn = $('#langToggle');
    if (btn) {
      btn.querySelector('.lang-current').textContent = lang === 'es' ? 'ES' : 'EN';
      btn.querySelector('.lang-alt').textContent = lang === 'es' ? 'EN' : 'ES';
    }

    if (notify) showToast(dict['toast.lang']);
  }

  /* ========================================================================
     3. 3D INTERACTIVE DEV PASS (SPRING TILT + GLARE + FLIP)
     ======================================================================== */
  function initDevPass() {
    const scene = $('#devPassScene');
    const card = $('#devPass');
    if (!scene || !card) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isFlipped = false;
    let isHovering = false;

    // Smooth damped physics state
    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetFlip = 0;
    let currentFlip = 0;

    function applyTransform() {
      const totalRy = currentFlip + currentRy;
      card.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${totalRy.toFixed(2)}deg)`;
      const normalized = ((totalRy % 360) + 360) % 360;
      const showingBack = normalized > 90 && normalized < 270;
      card.classList.toggle('is-showing-back', showingBack);
    }

    function tick() {
      // Smooth spring-like interpolation
      currentRx += (targetRx - currentRx) * 0.12;
      currentRy += (targetRy - currentRy) * 0.12;
      currentFlip += (targetFlip - currentFlip) * 0.14;

      if (!isHovering && !prefersReduced) {
        const t = performance.now() * 0.0012;
        targetRx = Math.sin(t) * 2.2;
        targetRy = Math.cos(t * 0.8) * 3.0;
      }

      applyTransform();
      requestAnimationFrame(tick);
    }

    if (!prefersReduced) {
      // Disable CSS transition while RAF drives continuous smooth physics
      card.style.transition = 'none';
      requestAnimationFrame(tick);
    }

    scene.addEventListener('pointerenter', () => {
      isHovering = true;
      card.style.setProperty('--glare-opacity', '0.85');
    });

    scene.addEventListener('pointermove', (e) => {
      if (prefersReduced) return;
      const rect = scene.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const nx = (x - 0.5) * 2; // -1 to 1
      const ny = (y - 0.5) * 2;

      targetRx = -ny * 13;
      targetRy = nx * 15;

      // Mirror glare X coordinate when flipped so reflection tracks cursor naturally
      const glareX = isFlipped ? (1 - x) * 100 : x * 100;
      const glareY = y * 100;
      card.style.setProperty('--mx', `${glareX.toFixed(1)}%`);
      card.style.setProperty('--my', `${glareY.toFixed(1)}%`);
      card.style.setProperty('--sheen-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--sheen-y', `${(y * 100).toFixed(1)}%`);
    });

    scene.addEventListener('pointerleave', () => {
      isHovering = false;
      targetRx = 0;
      targetRy = 0;
      card.style.setProperty('--glare-opacity', '0.35');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '30%');
    });

    function toggleFlip() {
      isFlipped = !isFlipped;
      targetFlip = isFlipped ? 180 : 0;
      card.setAttribute('aria-pressed', String(isFlipped));
      if (prefersReduced) {
        card.style.transform = `rotateY(${targetFlip}deg)`;
        card.classList.toggle('is-showing-back', isFlipped);
      }
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('.pass-stop-flip')) return;
      toggleFlip();
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement && document.activeElement.closest('.pass-stop-flip')) return;
        e.preventDefault();
        toggleFlip();
      }
    });
  }

  /* ========================================================================
     4. SPOTLIGHT HOVER GLOW ON CARDS
     ======================================================================== */
  function initSpotlights() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    $$('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--sx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--sy', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ========================================================================
     5. EXPERIENCE STACK FILTER
     ======================================================================== */
  function initExperienceFilter() {
    const chips = $$('.filter-chip');
    const cards = $$('.exp-card');
    const ladderItems = $$('.ladder-item');
    const tags = $$('.tag-row span');

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;
        chips.forEach((c) => c.classList.toggle('is-active', c === chip));

        cards.forEach((card) => {
          const techs = (card.dataset.tech || '').split(' ');
          const matches = filter === 'all' || techs.includes(filter);
          card.classList.toggle('is-dimmed', !matches);
        });

        ladderItems.forEach((item) => {
          const techs = (item.dataset.tech || '').split(' ');
          const matches = filter === 'all' || techs.includes(filter);
          item.classList.toggle('is-dimmed', !matches);
        });

        tags.forEach((tag) => {
          const tagKey = tag.dataset.tag || '';
          tag.classList.toggle('is-highlighted', filter !== 'all' && tagKey === filter);
        });
      });
    });
  }

  /* ========================================================================
     6. INIT
     ======================================================================== */
  function init() {
    updateClock();
    setInterval(updateClock, 30000);

    initDevPass();
    initSpotlights();
    initExperienceFilter();

    // Language toggle
    const langBtn = $('#langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setLanguage(currentLang === 'es' ? 'en' : 'es', true);
      });
    }

    // Copy email buttons
    $$('.copy-email-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy));
    });

    // Print / Export CV buttons
    ['#navPrintBtn', '#mobilePrintBtn', '#passPrintBtn', '#contactPrintBtn'].forEach((sel) => {
      const el = $(sel);
      if (el) el.addEventListener('click', () => window.print());
    });

    // Mobile drawer
    const menuToggle = $('#menuToggle');
    const mobileMenu = $('#mobileMenu');
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(open));
        mobileMenu.setAttribute('aria-hidden', String(!open));
      });

      $$('.mobile-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileMenu.setAttribute('aria-hidden', 'true');
        });
      });
    }

    // Early reveal observer
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px 90px 0px' });

    $$('.reveal').forEach((el) => revealObs.observe(el));

    // Deterministic single-active-link scroll spy
    const sections = $$('main section[id]');
    const navLinks = $$('.nav-links .nav-link');
    const updateActiveNav = () => {
      const y = window.scrollY + 140;
      let activeId = '';
      for (const sec of sections) {
        if (y >= sec.offsetTop) activeId = sec.getAttribute('id');
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        activeId = 'contact';
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
      });
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
