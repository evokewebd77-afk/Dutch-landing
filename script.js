// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//  DigiMarketingArt Ã¢â‚¬â€ Luxury Light Editorial Script
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â

/* --- Web Audio API Synth Sound Design --- */
let audioCtx = null;
let soundEnabled = false;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playBeep(freq, type = 'sine', duration = 0.15, gainVal = 0.08) {
  if (!soundEnabled) return;
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn('Audio synthesis failed', e);
  }
}

const sounds = {
  click: () => playBeep(880, 'triangle', 0.08, 0.05),
  success: () => {
    playBeep(523.25, 'sine', 0.12, 0.05);
    setTimeout(() => playBeep(659.25, 'sine', 0.12, 0.05), 100);
    setTimeout(() => playBeep(783.99, 'sine', 0.2, 0.05), 200);
  },
  hover: () => playBeep(600, 'sine', 0.04, 0.02),
  nodeActive: () => {
    playBeep(293.66, 'triangle', 0.12, 0.03);
    setTimeout(() => playBeep(440, 'triangle', 0.2, 0.02), 80);
  }
};

/* --- Mobile Menu Portal --- */
const hamburger = document.getElementById('hamburger-menu');
const mobilePortal = document.getElementById('mobile-portal');

hamburger?.addEventListener('click', () => {
  mobilePortal?.classList.toggle('open');
});

mobilePortal?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobilePortal?.classList.remove('open');
  });
});

/* --- Theme Mode Toggler Removed --- */

/* --- Interactive Sound Toggle --- */
const soundToggle = document.getElementById('sound-toggle');
soundToggle?.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.classList.toggle('sound-active', soundEnabled);
  if (soundEnabled) {
    initAudio();
    sounds.success();
  }
});

// Sound events binder for all buttons and interactive elements
function bindHoverSounds() {
  document.querySelectorAll('a, button, input, select, textarea, .hub-node, .portfolio-card').forEach(el => {
    // Avoid double binding
    if (el.dataset.soundBound) return;
    el.dataset.soundBound = "true";
    
    el.addEventListener('mouseenter', () => {
      if (soundEnabled) sounds.hover();
    });
    el.addEventListener('click', () => {
      if (soundEnabled) sounds.click();
    });
  });
}
setTimeout(bindHoverSounds, 100);


/* --- Scroll Management --- */
const headerNav = document.getElementById('header-nav');
const scrollProg = document.getElementById('scroll-prog');

window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  
  if (sy > 40) {
    headerNav?.classList.add('scrolled');
  } else {
    headerNav?.classList.remove('scrolled');
  }
  
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (sy / totalHeight) * 100;
  if (scrollProg) {
    scrollProg.style.width = progress + '%';
  }
}, { passive: true });

/* --- Floating Particles --- */
(function createParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const count = 35;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'hero-particle' + (Math.random() > 0.85 ? ' is-core' : '');
    el.style.left = Math.random() * 100 + '%';
    el.style.animationDuration = (Math.random() * 12 + 8) + 's';
    el.style.animationDelay = (Math.random() * 12) + 's';
    el.style.width = el.style.height = (Math.random() * 3 + 2) + 'px';
    container.appendChild(el);
  }
})();

/* --- Mouse Spotlight --- */
(function initSpotlight() {
  const spot = document.getElementById('hero-spotlight');
  if (!spot) return;
  let raf = null;
  let tx = 0, ty = 0;
  let cx = 0, cy = 0;
  
  document.addEventListener('mousemove', e => {
    tx = e.clientX;
    ty = e.clientY;
    spot.classList.add('visible');
    if (!raf) {
      raf = requestAnimationFrame(function tick() {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        spot.style.left = cx + 'px';
        spot.style.top = cy + 'px';
        if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
          raf = requestAnimationFrame(tick);
        } else {
          raf = null;
        }
      });
    }
  });
  document.addEventListener('mouseleave', () => {
    spot.classList.remove('visible');
  });
})();

/* --- Animated Stat Counters --- */
(function initCounters() {
  const nums = document.querySelectorAll('.hero-stat-num');
  if (!nums.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  nums.forEach(el => observer.observe(el));
  
  function animateCounter(el, target) {
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const dur = 1500;
    const interval = Math.floor(dur / (target / step));
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, interval);
  }
})();

/* --- Card Follow Glow Effect --- */
document.querySelectorAll('.service-card').forEach(card => {
  const glow = card.querySelector('.card-glow-elem');
  card.addEventListener('mousemove', e => {
    if (glow) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      glow.style.left = x + 'px';
      glow.style.top = y + 'px';
    }
  });
});

/* --- Hub Map Interactions --- */
const hubDetails = {
  'hub-london': { city: 'London', country: 'United Kingdom', focus: 'Retail & Finance AI', ctr: '+284%', systems: '54 Campaigns', partner: 'Arthur Pendelton' },
  'hub-paris': { city: 'Paris', country: 'France', focus: 'Luxury Brand Automation', ctr: '+342%', systems: '48 Campaigns', partner: 'Chantal Beaumont' },
  'hub-amsterdam': { city: 'Amsterdam', country: 'Netherlands', focus: 'Fintech & SaaS', ctr: '+410%', systems: '62 Campaigns', partner: 'Sven van der Berg' },
  'hub-berlin': { city: 'Berlin', country: 'Germany', focus: 'Mobility & Logistics', ctr: '+312%', systems: '70 Campaigns', partner: 'Dr. Linus Weber' },
  'hub-zurich': { city: 'Zurich', country: 'Switzerland', focus: 'Wealth Management', ctr: '+265%', systems: '35 Campaigns', partner: 'Marc-AndrÃƒÂ© Keller' }
};

const mapNodes = document.querySelectorAll('.hub-node');

function selectHubNode(nodeId) {
  mapNodes.forEach(node => {
    node.classList.toggle('active', node.id === nodeId);
  });
  
  const details = hubDetails[nodeId];
  if (details) {
    document.getElementById('details-city').textContent = details.city;
    document.getElementById('details-country').textContent = details.country;
    document.getElementById('details-focus').textContent = details.focus;
    document.getElementById('details-ctr').textContent = details.ctr;
    document.getElementById('details-systems').textContent = details.systems;
    document.getElementById('details-partner').textContent = details.partner;
  }
}

mapNodes.forEach(node => {
  node.addEventListener('click', () => {
    selectHubNode(node.id);
    sounds.nodeActive();
  });
});

const hubKeys = Object.keys(hubDetails);
let activeHubIndex = 0;
setInterval(() => {
  activeHubIndex = (activeHubIndex + 1) % hubKeys.length;
  selectHubNode(hubKeys[activeHubIndex]);
}, 6000);

/* --- Scroll Reveal observer --- */
const revealItems = document.querySelectorAll('.reveal-item');
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => observer.observe(item));

/* --- Form Submissions --- */
const form = document.getElementById('contact-form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  sounds.success();
  
  const submitBtn = document.getElementById('form-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.innerHTML = '<span>Signal Dispatched</span> <i class="fa-solid fa-check"></i>';
    
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.innerHTML = '<span>Dispatch Signal</span> <i class="fa-solid fa-paper-plane"></i>';
      form.reset();
    }, 4000);
  }
});

/* =============================================================================
   NEW REDESIGN INTERACTIVE SCRIPTS
============================================================================= */

/* --- Hero Console Live Simulation --- */
(function initConsoleSimulation() {
  const tempVal = document.getElementById('model-temp');
  const syncVal = document.getElementById('sync-speed');
  const convVal = document.getElementById('conv-status');
  const activityVal = document.getElementById('live-activity');
  if (!tempVal) return;

  const activities = [
    "Bidding system optimized +12.4% CTR (London)",
    "Auditing localized search demand array (Paris)",
    "Intent signal captured: Retail segment (Amsterdam)",
    "PPC budget realigned dynamically (Berlin)",
    "Neural sync complete for Wealth hub (Zurich)",
    "Localized search query pipeline synced (London)",
    "Meta campaigns budget optimized +18.2% conversions (Paris)",
    "Machine learning intent calibration completed (Amsterdam)"
  ];

  const statuses = ["OPTIMIZING", "CALIBRATING", "SYNCED", "RUNNING"];

  setInterval(() => {
    // Temp fluctuation
    const temp = (0.70 + Math.random() * 0.08).toFixed(2);
    tempVal.textContent = temp;

    // Sync speed fluctuation
    const speed = Math.floor(780 + Math.random() * 150) + " ms";
    syncVal.textContent = speed;

    // Status shift
    if (Math.random() > 0.6) {
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      convVal.textContent = randomStatus;
    }

    // Log update
    if (Math.random() > 0.4) {
      const randomLog = activities[Math.floor(Math.random() * activities.length)];
      activityVal.textContent = randomLog;
    }
  }, 3000);
})();

/* --- ROI Calculator Logic --- */
(function initROICalculator() {
  const spendSlider = document.getElementById('spend-slider');
  const ctrSlider = document.getElementById('ctr-slider');
  const industrySelect = document.getElementById('industry-select');
  const spendValLabel = document.getElementById('spend-val');
  const ctrValLabel = document.getElementById('ctr-val');
  const resRevenue = document.getElementById('res-revenue');
  const resRoas = document.getElementById('res-roas');

  if (!spendSlider) return;

  function calculateResults() {
    const spend = parseFloat(spendSlider.value);
    const convRate = parseFloat(ctrSlider.value);
    const industry = industrySelect.value;

    let liftFactor = 1.5;
    let baseRoas = 2.2;

    if (industry === 'ecommerce') {
      liftFactor = 1.62;
      baseRoas = 2.4;
    } else if (industry === 'saas') {
      liftFactor = 1.5;
      baseRoas = 3.2;
    } else if (industry === 'finance') {
      liftFactor = 1.35;
      baseRoas = 4.0;
    } else if (industry === 'automotive') {
      liftFactor = 1.45;
      baseRoas = 2.0;
    }

    const currentRevenue = spend * baseRoas;
    const projectedRevenue = currentRevenue * liftFactor;
    const netRevenueLift = projectedRevenue - currentRevenue;
    const finalRoas = projectedRevenue / spend;

    // Update slider labels
    spendValLabel.textContent = 'Ã¢â€šÂ¬' + spend.toLocaleString();
    ctrValLabel.textContent = convRate.toFixed(1) + '%';

    // Animate output values (Revenue Lift & ROAS)
    animateNumber(resRevenue, Math.round(netRevenueLift), 'Ã¢â€šÂ¬');
    animateNumber(resRoas, finalRoas, '', 'Ãƒâ€”');

    // Update bars
    const currentBarWidth = Math.min(95, Math.max(15, convRate * 8));
    const projectedBarWidth = Math.min(100, currentBarWidth * liftFactor);
    document.querySelector('.chart-bar-fill.current').style.width = currentBarWidth + '%';
    document.querySelector('.chart-bar-fill.projected').style.width = projectedBarWidth + '%';
  }

  function animateNumber(element, target, prefix = '', suffix = '') {
    let start = 0;
    const duration = 500;
    const startTime = performance.now();
    const startVal = parseFloat(element.textContent.replace(/[^0-9.]/g, '')) || 0;

    function update(time) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      const current = startVal + (target - startVal) * easeProgress;
      
      if (suffix === 'Ãƒâ€”') {
        element.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        element.textContent = prefix + Math.round(current).toLocaleString() + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  spendSlider.addEventListener('input', calculateResults);
  ctrSlider.addEventListener('input', calculateResults);
  industrySelect.addEventListener('change', calculateResults);

  // Trigger initial calculation
  calculateResults();
})();

/* --- Portfolio Case Study Modals --- */
(function initCaseModals() {
  const modal = document.getElementById('case-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalTags = document.getElementById('modal-tags');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalDesc = document.getElementById('modal-desc');
  const modalMetricCtr = document.getElementById('modal-metric-ctr');
  const modalMetricConv = document.getElementById('modal-metric-conv');
  const modalMetricValue = document.getElementById('modal-metric-value');

  if (!modal) return;

  const caseData = [
    {
      title: "If Your Funnel Still Has Stages, You're Already Behind",
      subtitle: "The Traditional Funnel Is Dead. Here's What Replaced It.",
      tags: ["Marketing", "Growth"],
      image: "eu_tech_innovation.png",
      desc: "Traditional marketing funnels force users through artificial, linear stages (Awareness -> Interest -> Consideration -> Action). In reality, today's customer journey is a web of instant discoveries and rapid buying signals. Our AI-driven strategies align campaigns with active intent models, targeting customers dynamically without stage gating.",
      metricCtr: "+162%",
      metricConv: "+38%",
      metricValue: "3.8x ROAS"
    },
    {
      title: "How Brands Are Secretly 'Whispering' to You on Social Media",
      subtitle: "The psychology of personalized dynamic feeds",
      tags: ["Social Media", "Psychology"],
      image: "ai_marketing_abstract.png",
      desc: "Ever scrolled your feed and felt like an ad spoke to your exact internal monologue- That's not magic; it's self-learning intent optimization. We configure real-time feedback loops that monitor interaction latency and visual attention, generating dynamic copy adaptations tailored to each user profile instantly.",
      metricCtr: "+312%",
      metricConv: "+88%",
      metricValue: "4.1x ROI"
    },
    {
      title: "The Psychology of 'Almost Buying' & Checkout Drops",
      subtitle: "Why prospects abandon carts, and how to recover them",
      tags: ["Conversion", "Analytics"],
      image: "hero_visual.png",
      desc: "Over 70% of digital carts are abandoned at checkout. By deploying micro-intent tracking, we identify friction points (such as form delays, visual noise, or hidden costs) before the user leaves. We capture recovery signals instantly to deploy technical optimization scripts, recovering up to 26% of lost revenue.",
      metricCtr: "+265%",
      metricConv: "+42%",
      metricValue: "26% Recov."
    }
  ];

  // Attach event listener to all portfolio cards
  document.querySelectorAll('.portfolio-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      const data = caseData[index];
      if (data) {
        modalImg.src = data.image;
        modalTitle.textContent = data.title;
        modalSubtitle.textContent = data.subtitle;
        modalDesc.textContent = data.desc;
        modalMetricCtr.textContent = data.metricCtr;
        modalMetricConv.textContent = data.metricConv;
        modalMetricValue.textContent = data.metricValue;

        // Clear and rebuild tags
        modalTags.innerHTML = '';
        data.tags.forEach(tag => {
          const span = document.createElement('span');
          span.textContent = tag;
          modalTags.appendChild(span);
        });

        // Open modal
        modal.classList.add('open');
        bindHoverSounds();
        if (soundEnabled) sounds.nodeActive();
      }
    });
  });

  // Close triggers
  modalClose?.addEventListener('click', () => {
    modal.classList.remove('open');
    if (soundEnabled) sounds.click();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      if (soundEnabled) sounds.click();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      modal.classList.remove('open');
      if (soundEnabled) sounds.click();
    }
  });
})();

/* =============================================================================
   LANGUAGE TOGGLE Ã¢â‚¬â€ ENGLISH / DUTCH
============================================================================= */
(function initLangToggle() {

  // Ã¢â€â‚¬Ã¢â€â‚¬ Data-i18n elements Ã¢â€â‚¬Ã¢â€â‚¬
  const i18nKeys = new Set();
  const translatableElements = [];

  // Collect all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    i18nKeys.add(key);
    translatableElements.push({
      el,
      key,
      original: el.innerHTML
    });
  });

  // Ã¢â€â‚¬Ã¢â€â‚¬ Translations Ã¢â€â‚¬Ã¢â€â‚¬
  const translations = {
    // Navbar
    "nav-home": { en: "Home", nl: "Home" },
    "nav-services": { en: "Services", nl: "Diensten" },
    "nav-process": { en: "Process", nl: "Proces" },
    "nav-network": { en: "EU Network", nl: "EU Netwerk" },
    "nav-insights": { en: "Insights", nl: "Inzichten" },
    "nav-cta": { en: "Get Started", nl: "Start Nu" },
    "nav-contact": { en: "Contact", nl: "Contact" },
    "logo-tagline": { en: "Digital Advertisement <em>MARKETING NETWORK</em>", nl: "Digitale Advertentie <em>MARKETING NETWERK</em>" },

    // Hero
    "hero-tech-1": { en: "DIGITAL GROWTH", nl: "DIGITALE GROEI" },
    "hero-tech-2": { en: "AI AUTOMATION", nl: "AI AUTOMATISERING" },
    "hero-tech-3": { en: "COMPLIANCE-READY SYSTEMS", nl: "COMPLIANCE-GEREDE SYSTEMEN" },
    "hero-headline": { en: "Digital Growth.<br/><span style=\"color: #ffb6c1;\">Built Right.</span><br/>Ready to Scale.", nl: "Digitale Groei.<br/><span style=\"color: #ffb6c1;\">Juist Gebouwd.</span><br/>Klaar om te Schalen." },
    "hero-desc": { en: "Empowering businesses with digital marketing, AI automation, and smart business solutions designed to attract leads, automate workflows, improve visibility, and build reliable digital systems.", nl: "Bedrijven versterken met digitale marketing, AI-automatisering en slimme bedrijfsoplossingen om leads aan te trekken, workflows te automatiseren, zichtbaarheid te verbeteren en betrouwbare digitale systemen te bouwen." },
    "hero-serv-label": { en: "Our Core Solutions", nl: "Onze Kernoplossingen" },
    "hero-serv-1": { en: "Growth Marketing", nl: "Groei Marketing" },
    "hero-serv-2": { en: "AI Automation", nl: "AI Automatisering" },
    "hero-serv-3": { en: "Web Presence", nl: "Web Aanwezigheid" },
    "hero-serv-4": { en: "Lead Generation", nl: "Leadgeneratie" },
    "hero-serv-5": { en: "Analytics", nl: "Analytics" },
    "hero-cta-1": { en: "Book a Strategy Meeting", nl: "Boek een Strategisch Overleg" },
    "hero-cta-2": { en: "Explore Our Services", nl: "Ontdek Onze Diensten" },
    "scroll-lbl": { en: "Scroll", nl: "Scroll" },

    // About
    "about-tag": { en: "About Us", nl: "Over Ons" },
    "about-title": { en: "Empowering Businesses for <em>Digital Growth</em>", nl: "Bedrijven Versterken voor <em>Digitale Groei</em>" },
    "about-desc-1": { en: "Digital Advertisement Marketing Network, in partnership with Evoke AI, helps businesses accelerate growth through integrated digital solutions. We combine strategy, technology, automation, and compliance-ready systems to help organizations strengthen their online presence, streamline operations, and achieve sustainable business success.", nl: "Digital Advertisement Marketing Network, in samenwerking met Evoke AI, helpt bedrijven groei te versnellen via geÃƒÂ¯ntegreerde digitale oplossingen. We combineren strategie, technologie, automatisering en compliance-gereede systemen om organisaties te helpen hun online aanwezigheid te versterken, processen te stroomlijnen en duurzaam bedrijfssucces te behalen." },
    "about-desc-2": { en: "Whether you're looking to generate more leads, automate repetitive processes, or build a stronger digital foundation, we provide practical solutions tailored to your business goals.", nl: "Of u nu meer leads wilt genereren, repetitieve processen wilt automatiseren of een sterkere digitale basis wilt bouwen, we bieden praktische oplossingen die zijn afgestemd op uw bedrijfsdoelen." },

    // Services section
    "serv-section-tag": { en: "Our Services", nl: "Onze Diensten" },
    "serv-section-title": { en: "End-to-End Digital &amp; <em>Compliance-Ready Solutions</em>", nl: "End-to-End Digitale &amp; <em>Compliance-Gereede Oplossingen</em>" },
    "svc-inc-label": { en: "Services Include:", nl: "Diensten omvatten:" },
    "svc-1-title": { en: "Digital Growth", nl: "Digitale Groei" },
    "svc-1-desc": { en: "Drive sustainable business growth with strategic digital marketing solutions designed to increase visibility, generate qualified leads, and improve campaign performance.", nl: "Stimuleer duurzame bedrijfsgroei met strategische digitale marketingoplossingen die zijn ontworpen om zichtbaarheid te vergroten, gekwalificeerde leads te genereren en campagneprestaties te verbeteren." },
    "svc-1-li-1": { en: "Google Ads", nl: "Google Ads" },
    "svc-1-li-2": { en: "Meta Ads", nl: "Meta Ads" },
    "svc-1-li-3": { en: "SEO", nl: "SEO" },
    "svc-1-li-4": { en: "Social Media Marketing", nl: "Social Media Marketing" },
    "svc-1-li-5": { en: "Performance Campaigns", nl: "Prestatiecampagnes" },
    "svc-1-li-6": { en: "Lead Generation", nl: "Leadgeneratie" },
    "svc-2-title": { en: "Website &amp;<br/><span>Digital Presence</span>", nl: "Website &amp;<br/><span>Digitale Aanwezigheid</span>" },
    "svc-2-desc": { en: "Build a professional online presence with responsive, high-performing websites that represent your brand and support business growth.", nl: "Bouw een professionele online aanwezigheid met responsieve, hoogpresterende websites die uw merk vertegenwoordigen en bedrijfsgroei ondersteunen." },
    "svc-2-li-1": { en: "Business Websites", nl: "Zakelijke Websites" },
    "svc-2-li-2": { en: "Landing Pages", nl: "Landingspagina's" },
    "svc-2-li-3": { en: "Responsive Design", nl: "Responsief Ontwerp" },
    "svc-2-li-4": { en: "Brand Presentation", nl: "Merkpresentatie" },
    "svc-2-li-5": { en: "Website Optimization", nl: "Website Optimalisatie" },
    "svc-2-li-6": { en: "User Experience Improvements", nl: "Gebruikerservaring Verbeteringen" },
    "svc-3-title": { en: "AI Automation<br/><span>&amp; Workflows</span>", nl: "AI Automatisering<br/><span>&amp; Workflows</span>" },
    "svc-3-desc": { en: "Transform repetitive business tasks into intelligent automated workflows that save time, improve efficiency, and enhance customer experiences.", nl: "Transformeer repetitieve bedrijfstaken in intelligente geautomatiseerde workflows die tijd besparen, efficiÃƒÂ«ntie verbeteren en klantervaringen verrijken." },
    "svc-3-li-1": { en: "AI Chatbots", nl: "AI Chatbots" },
    "svc-3-li-2": { en: "Workflow Automation", nl: "Workflow Automatisering" },
    "svc-3-li-3": { en: "CRM Automation", nl: "CRM Automatisering" },
    "svc-3-li-4": { en: "Lead Management", nl: "Lead Management" },
    "svc-3-li-5": { en: "Process Automation", nl: "Procesautomatisering" },
    "svc-3-li-6": { en: "Smart Integrations", nl: "Slimme Integraties" },
    "svc-4-title": { en: "Analytics &amp;<br/><span>Reporting</span>", nl: "Analytics &amp;<br/><span>Rapportage</span>" },
    "svc-4-desc": { en: "Track business performance with meaningful insights, dashboards, and reporting that help you make informed decisions.", nl: "Volg bedrijfsprestaties met betekenisvolle inzichten, dashboards en rapportage die u helpen weloverwogen beslissingen te nemen." },
    "svc-4-li-1": { en: "Performance Tracking", nl: "Prestatie Tracking" },
    "svc-4-li-2": { en: "Marketing Analytics", nl: "Marketing Analytics" },
    "svc-4-li-3": { en: "Business Dashboards", nl: "Zakelijke Dashboards" },
    "svc-4-li-4": { en: "KPI Reporting", nl: "KPI Rapportage" },
    "svc-4-li-5": { en: "Campaign Analysis", nl: "Campagne Analyse" },
    "svc-4-li-6": { en: "Growth Insights", nl: "Groei Inzichten" },
    "svc-5-title": { en: "Compliance-Ready<br/><span>Digital Setup</span>", nl: "Compliance-Gereed<br/><span>Digitale Opzet</span>" },
    "svc-5-desc": { en: "Develop secure and privacy-focused digital systems that support regulatory compliance while protecting customer data and improving business trust.", nl: "Ontwikkel veilige en privacygerichte digitale systemen die voldoen aan regelgeving, klantgegevens beschermen en bedrijfsvertrouwen vergroten." },
    "svc-5-li-1": { en: "Privacy-Friendly Forms", nl: "Privacyvriendelijke Formulieren" },
    "svc-5-li-2": { en: "Secure Data Collection", nl: "Veilige Gegevensverzameling" },
    "svc-5-li-3": { en: "Digital Compliance Support", nl: "Digitale Compliance Ondersteuning" },
    "svc-5-li-4": { en: "Customer Data Protection", nl: "Klantgegevens Bescherming" },
    "svc-5-li-5": { en: "Accessibility Best Practices", nl: "Toegankelijkheid Best Practices" },
    "svc-5-li-6": { en: "Compliance-Ready Systems", nl: "Compliance-Gereede Systemen" },
    "serv-footer-text": { en: "We combine strategy, technology and execution to build digital systems that attract, convert and improve.", nl: "We combineren strategie, technologie en uitvoering om digitale systemen te bouwen die aantrekken, converteren en verbeteren." },

    // Build section
    "build-section-tag": { en: "How We Build", nl: "Hoe We Bouwen" },
    "build-section-title": { en: "Your Digital <em>System</em>", nl: "Uw Digitale <em>Systeem</em>" },
    "build-section-desc": { en: "Every project follows a structured process with compliance considered at every stage.", nl: "Elk project volgt een gestructureerd proces met compliance-overwegingen in elke fase." },
    "build-hdr-stage": { en: "STAGE", nl: "FASE" },
    "build-hdr-do": { en: "WHAT WE DO", nl: "WAT WE DOEN" },
    "build-hdr-out": { en: "OUTPUT", nl: "UITVOER" },
    "build-stage-1": { en: "1 Ã¢â‚¬â€ Discover", nl: "1 Ã¢â‚¬â€ Ontdekken" },
    "build-do-1": { en: "Understand your business, audience, objectives, and growth opportunities.", nl: "Begrijp uw bedrijf, publiek, doelstellingen en groeikansen." },
    "build-out-1": { en: "Strategy Note", nl: "Strategienota" },
    "build-stage-2": { en: "2 Ã¢â‚¬â€ Design", nl: "2 Ã¢â‚¬â€ Ontwerpen" },
    "build-do-2": { en: "Develop marketing strategies, automation workflows, and customer journey planning.", nl: "Ontwikkel marketingstrategieÃƒÂ«n, automatiseringworkflows en klantreisplanning." },
    "build-out-2": { en: "Growth Blueprint", nl: "Groei Blauwdruk" },
    "build-stage-3": { en: "3 Ã¢â‚¬â€ Build", nl: "3 Ã¢â‚¬â€ Bouwen" },
    "build-do-3": { en: "Create websites, automation systems, marketing campaigns, and tracking infrastructure.", nl: "Maak websites, automatiseringssystemen, marketingcampagnes en trackinginfrastructuur." },
    "build-out-3": { en: "Ready-to-Launch Setup", nl: "Lanceerklare Opzet" },
    "build-stage-4": { en: "4 Ã¢â‚¬â€ Launch", nl: "4 Ã¢â‚¬â€ Lancering" },
    "build-do-4": { en: "Execute campaigns, monitor performance, and activate automation systems.", nl: "Voer campagnes uit, monitor prestaties en activeer automatiseringssystemen." },
    "build-out-4": { en: "Live Campaign System", nl: "Live Campagnesysteem" },
    "build-stage-5": { en: "5 Ã¢â‚¬â€ Improve", nl: "5 Ã¢â‚¬â€ Verbeteren" },
    "build-do-5": { en: "Review performance, optimize campaigns, automate further, and continuously improve business growth.", nl: "Evalueer prestaties, optimaliseer campagnes, automatiseer verder en verbeter continue bedrijfsgroei." },
    "build-out-5": { en: "Improvement Plan", nl: "Verbeterplan" },
    "build-compliance": { en: "We are aware of and sensitive to the complexities of compliance ecosystems.", nl: "We zijn ons bewust van en gevoelig voor de complexiteit van compliance-ecosystemen." },
    "build-fw-label": { en: "FRAMEWORK", nl: "KADER" },
    "build-fw-1-title": { en: "Data Privacy", nl: "Gegevensprivacy" },
    "build-fw-1-desc": { en: "GDPR, US Data Privacy, Lawful Processing", nl: "AVG, Amerikaanse Gegevensprivacy, Rechtmatige Verwerking" },
    "build-fw-2-title": { en: "Accessibility", nl: "Toegankelijkheid" },
    "build-fw-2-desc": { en: "UAE ADA, Accessibility (WCAG), Inclusion, Public Sector Accessibility", nl: "UAE ADA, Toegankelijkheid (WCAG), Inclusie, Overheidstoegankelijkheid" },

    // Why Choose
    "why-tag": { en: "Why Choose", nl: "Waarom Kiezen" },
    "why-title": { en: "Digital Advertisement <em>Marketing Network</em>", nl: "Digital Advertisement <em>Marketing Netwerk</em>" },
    "why-1-title": { en: "Strategy-First<br/><span>Approach</span>", nl: "Strategie-Eerst<br/><span>Aanpak</span>" },
    "why-1-desc": { en: "Every solution begins with understanding your business objectives before implementing technology.", nl: "Elke oplossing begint met het begrijpen van uw bedrijfsdoelstellingen voordat technologie wordt geÃƒÂ¯mplementeerd." },
    "why-2-title": { en: "Integrated Digital<br/><span>Solutions</span>", nl: "GeÃƒÂ¯ntegreerde Digitale<br/><span>Oplossingen</span>" },
    "why-2-desc": { en: "Marketing, websites, automation, analytics, and compliance work together as one connected system.", nl: "Marketing, websites, automatisering, analytics en compliance werken samen als ÃƒÂ©ÃƒÂ©n verbonden systeem." },
    "why-3-title": { en: "AI-Powered<br/><span>Innovation</span>", nl: "AI-Gestuurde<br/><span>Innovatie</span>" },
    "why-3-desc": { en: "Modern AI solutions streamline operations, reduce manual work, and improve customer engagement.", nl: "Moderne AI-oplossingen stroomlijnen operaties, verminderen handmatig werk en verbeteren klantbetrokkenheid." },
    "why-4-title": { en: "Compliance-Aware<br/><span>Systems</span>", nl: "Compliance-Bewuste<br/><span>Systemen</span>" },
    "why-4-desc": { en: "Digital systems are built with privacy, accessibility, and compliance considerations from the beginning.", nl: "Digitale systemen worden vanaf het begin gebouwd met privacy, toegankelijkheid en compliance-overwegingen." },
    "why-5-title": { en: "Scalable<br/><span>Growth</span>", nl: "Schaalbare<br/><span>Groei</span>" },
    "why-5-desc": { en: "Solutions are designed to grow alongside your business without unnecessary complexity.", nl: "Oplossingen zijn ontworpen om mee te groeien met uw bedrijf zonder onnodige complexiteit." },

    // Meeting section
    "contact-custom-title": { en: "Contact Us", nl: "Neem Contact Op" },
    "contact-custom-headline": { en: "Let's Build Something <span style=\"color: var(--primary);\">Intelligent.</span>", nl: "Laten We Iets <span style=\"color: var(--primary);\">Intelligents</span> Bouwen." },
    "contact-custom-desc": { en: "Ready to scale your business with AI-powered marketing- Reach out and let's make it happen.", nl: "Klaar om uw bedrijf te schalen met AI-gestuurde marketing- Neem contact op en laten we het waarmaken." },
    "meeting-brand-title": { en: "DIGITAL ADVERTISEMENT", nl: "DIGITALE ADVERTENTIE" },
    "meeting-brand-sub": { en: "MARKETING NETWORK", nl: "MARKETING NETWERK" },
    "meeting-brand-tag": { en: "with Evoke AI", nl: "met Evoke AI" },
    "meeting-brand-badges": { en: "DIGITAL GROWTH Ã¢â‚¬Â¢ AI AUTOMATION Ã¢â‚¬Â¢ COMPLIANCE-READY SYSTEMS", nl: "DIGITALE GROEI Ã¢â‚¬Â¢ AI AUTOMATISERING Ã¢â‚¬Â¢ COMPLIANCE-GEREDE SYSTEMEN" },
    "meeting-headline": { en: "BOOK A<br/>STRATEGY<br/>MEETING.", nl: "BOEK EEN<br/>STRATEGISCH<br/>OVERLEG." },
    "meeting-desc-1": { en: "One Scan. One Booking Step.", nl: "EÃƒÂ©n Scan. Ãƒâ€°ÃƒÂ©n Boekingsstap." },
    "meeting-desc-2": { en: "Connect with our team to discuss your digital growth goals, automation opportunities, and compliance-ready business solutions.", nl: "Neem contact op met ons team om uw digitale groeidoelen, automatiseringsmogelijkheden en compliance-gereede bedrijfsoplossingen te bespreken." },
    "meeting-desc-3": { en: "Whether you need a stronger online presence, AI-powered workflows, or a complete digital transformation strategy, we're here to help you build a system designed for long-term success.", nl: "Of u nu een sterkere online aanwezigheid, AI-gestuurde workflows of een complete digitale transformatiestrategie nodig heeft, we staan klaar om u te helpen een systeem te bouwen dat is ontworpen voor succes op lange termijn." },
    "meeting-cta": { en: "Book Your Strategy Meeting", nl: "Boek Uw Strategisch Overleg" },
    "meeting-qr-label": { en: "SCAN TO BOOK YOUR MEETING", nl: "SCAN OM UW OVERLEG TE BOEKEN" },

    // Footer
    "footer-tagline": { en: "Digital Advertisement <em>MARKETING NETWORK</em>", nl: "Digitale Advertentie <em>MARKETING NETWERK</em>" },
    "footer-desc": { en: "Empowering brands with AI-driven strategies and creative excellence. Your partner in digital dominance.", nl: "Merken versterken met AI-gestuurde strategieÃƒÂ«n en creatieve excellentie. Uw partner in digitale dominantie." },
    "footer-serv-title": { en: "Services", nl: "Diensten" },
    "footer-serv-1": { en: "Google &amp; Meta Ads", nl: "Google &amp; Meta Ads" },
    "footer-serv-2": { en: "SEO &amp; Tech Audits", nl: "SEO &amp; Technische Audits" },
    "footer-serv-3": { en: "Lead Generation", nl: "Leadgeneratie" },
    "footer-serv-4": { en: "Content &amp; Graphic Design", nl: "Content &amp; Grafisch Ontwerp" },
    "footer-comp-title": { en: "Company", nl: "Bedrijf" },
    "footer-comp-1": { en: "EU Networks", nl: "EU Netwerken" },
    "footer-comp-2": { en: "Insights &amp; Blogs", nl: "Inzichten &amp; Blogs" },
    "footer-comp-3": { en: "Clients", nl: "Klanten" },
    "footer-comp-4": { en: "Contact Portal", nl: "Contactportaal" },
    "footer-copyright": { en: "Ã‚Â©Â© 2026 DigiMarketingArt. All rights reserved.", nl: "Ã‚Â©Â© 2026 DigiMarketingArt. Alle rechten voorbehouden." }
  };

  // Ã¢â€â‚¬Ã¢â€â‚¬ State Ã¢â€â‚¬Ã¢â€â‚¬
  let currentLang = localStorage.getItem('lang') || 'en';
  const toggleBtn = document.getElementById('lang-toggle');
  const toggleText = document.getElementById('lang-toggle-text');

  function applyLanguage(lang) {
    translatableElements.forEach(({ el, key }) => {
      const t = translations[key];
      if (t && t[lang]) {
        el.innerHTML = t[lang];
      }
    });
    currentLang = lang;
    localStorage.setItem('lang', lang);
    if (toggleText) {
      toggleText.textContent = lang === 'en' ? 'NL' : 'EN';
    }
    document.documentElement.setAttribute('data-lang', lang);
  }

  // Ã¢â€â‚¬Ã¢â€â‚¬ Toggle handler Ã¢â€â‚¬Ã¢â€â‚¬
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = currentLang === 'en' ? 'nl' : 'en';
      applyLanguage(next);
    });
  }

  // Ã¢â€â‚¬Ã¢â€â‚¬ Initial load Ã¢â€â‚¬Ã¢â€â‚¬
  applyLanguage(currentLang);

})();

(function initConstellation() {
  const canvas = document.getElementById('hero-constellation');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  const particles = [];
  const particleCount = 60;
  const maxDistance = 110;
  const mouse = { x: null, y: null, radius: 160 };

  function resizeCanvas() {
    if (canvas.offsetWidth !== width || canvas.offsetHeight !== height) {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
  }
  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.9;
      this.vy = (Math.random() - 0.5) * 0.9;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      const isDark = false;
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(203, 0, 33, 0.45)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    resizeCanvas();
    ctx.clearRect(0, 0, width, height);

    const isDark = false;
    const lineColor = isDark ? '255, 255, 255' : '203, 0, 33';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.update();
      p.draw();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.16;
          ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const distToMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (distToMouse < mouse.radius) {
          const alpha = (1 - distToMouse / mouse.radius) * 0.28;
          ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
})();

// Back to Top Button Logic
document.addEventListener('DOMContentLoaded', () => {
  const bttBtn = document.getElementById('backToTop');
  if (bttBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        bttBtn.classList.add('visible');
      } else {
        bttBtn.classList.remove('visible');
      }
    });
    bttBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});







