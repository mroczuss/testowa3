/* ===========================
   APARTAMENTY IDZAK – script.js
=========================== */

// ── Header scroll effect ──────────────────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ── PAGE SWITCHING SYSTEM ─────────────────────────────────────────
let mapInitialized = false;
let currentPage = 'home';

function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === pageId);
  });

  currentPage = pageId;

  // Initialize map only when map page is shown (Leaflet needs visible container)
  if (pageId === 'map' && !mapInitialized) {
    initMap();
    mapInitialized = true;
  } else if (pageId === 'map' && mapInitialized) {
    // Invalidate size in case container was hidden
    setTimeout(() => map && map.invalidateSize(), 100);
  }
}

// ── Hamburger menu ────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});

// ── Nav links ─────────────────────────────────────────────────────
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const section = link.dataset.section;
    if (section) showPage(section);
    // Close hamburger menu
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});

// ── Hero nav buttons & scroll cards ──────────────────────────────
document.querySelectorAll('.hero-nav-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const section = btn.dataset.section;
    if (section) showPage(section);
  });
});

// ── Logo → home ───────────────────────────────────────────────────
document.getElementById('logo-home').addEventListener('click', () => {
  showPage('home');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
});

// ── Attraction tabs ───────────────────────────────────────────────
const attrTabs = document.querySelectorAll('.attr-tab');
const attrPanels = document.querySelectorAll('.attr-panel');

attrTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    attrTabs.forEach(t => t.classList.remove('active'));
    attrPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('tab-' + target);
    if (panel) panel.classList.add('active');
  });
});

// ── Leaflet Map (lazy init) ───────────────────────────────────────
let map = null;

function initMap() {
  const MAP_CENTER = [54.755, 17.535];
  const MAP_ZOOM = 10;

  map = L.map('leaflet-map', {
    center: MAP_CENTER,
    zoom: MAP_ZOOM,
    scrollWheelZoom: false
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18
  }).addTo(map);

  function makeIcon(color) {
    return L.divIcon({
      className: '',
      html: `<div style="
        width:32px;height:32px;
        background:${color};
        border:3px solid white;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        box-shadow:0 3px 12px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -36]
    });
  }

  const aptIcon  = makeIcon('#1a6b8a');
  const attrIcon = makeIcon('#e8a838');

  const apartments = [
    { name: 'Apartament 1 – Bursztyn', lat: 50.096399, lng: 19.932868, desc: 'Przytulny apartament dla 2–4 osób' },
    { name: 'Apartament 2 – Fala',     lat: 54.758, lng: 17.538, desc: 'Przestronny apartament dla rodzin' },
    { name: 'Apartament 3 – Mewa',     lat: 54.755, lng: 17.525, desc: 'Romantyczny apartament dla par' },
    { name: 'Apartament 4 – Horyzont kurwa', lat: 54.750, lng: 17.545, desc: 'Największy apartament dla wielkich w chuj grup' }
  ];

  apartments.forEach(apt => {
    L.marker([apt.lat, apt.lng], { icon: aptIcon })
      .addTo(map)
      .bindPopup(`
        <strong style="color:#1a6b8a;font-size:1rem;">${apt.name}</strong><br>
        <span style="color:#666;font-size:0.88rem;">${apt.desc}</span><br>
        <span style="color:#e8a838;font-weight:600;font-size:0.85rem;cursor:pointer;" onclick="showPage('contact')">Zapytaj o termin →</span>
      `);
  });

  const attractions = [
    { name: 'Plaża Łeba',         lat: 54.770, lng: 17.535, cat: '🏖️ Plaża' },
    { name: 'Ruchome wydmy',      lat: 54.745, lng: 17.490, cat: '🥾 Atrakcja' },
    { name: 'Latarnia morska',    lat: 54.780, lng: 17.560, cat: '🗼 Zabytek' },
    { name: 'Trasy rowerowe',     lat: 54.740, lng: 17.555, cat: '🚴 Aktywny' },
    { name: 'SPA & Wellness',     lat: 54.752, lng: 17.510, cat: '🧖 Relaks' },
    { name: 'Wesołe miasteczko',  lat: 54.765, lng: 17.548, cat: '🎡 Dzieci' }
  ];

  attractions.forEach(attr => {
    L.marker([attr.lat, attr.lng], { icon: attrIcon })
      .addTo(map)
      .bindPopup(`
        <strong style="color:#e8a838;font-size:1rem;">${attr.name}</strong><br>
        <span style="color:#666;font-size:0.88rem;">${attr.cat}</span>
      `);
  });
}

// ── EmailJS init ──────────────────────────────────────────────────
emailjs.init(EMAILJS_PUBLIC_KEY);

// ── Contact form ──────────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name  = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name || !email) {
    formNote.style.color = '#c0392b';
    formNote.textContent = window.i18n('form_error');
    return;
  }

  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = window.i18n('form_sending');
  btn.disabled = true;
  formNote.textContent = '';

  const templateParams = {
    to_email:   OWNER_EMAIL,
    from_name:  name,
    from_email: email,
    phone:      document.getElementById('phone').value.trim()     || '—',
    apartment:  document.getElementById('apartment').value        || '—',
    checkin:    document.getElementById('checkin').value          || '—',
    checkout:   document.getElementById('checkout').value         || '—',
    message:    document.getElementById('message').value.trim()   || '—',
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(() => {
      formNote.style.color = '#2e9e5b';
      formNote.textContent = window.i18n('form_success');
      contactForm.reset();
      btn.textContent = window.i18n('form_send');
      btn.disabled = false;
    })
    .catch((err) => {
      console.error('EmailJS error full:', JSON.stringify(err));
      const errMsg = err?.text || err?.message || JSON.stringify(err);
      formNote.style.color = '#c0392b';
      formNote.textContent = '❌ Błąd: ' + errMsg;
      btn.textContent = window.i18n('form_send');
      btn.disabled = false;
    });
});

// ── Init: show home page ──────────────────────────────────────────
showPage('home');
