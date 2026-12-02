/* ==========================================================
   BARBERÍA SAN JOSÉ — INTERACTIVE SCRIPTS
   ========================================================== */

const SERVICES = [
  {
    id: 'corte-cabelo',
    name: 'Corte de cabelo (Equipe San José)',
    price: 75,
    duration: '1h',
    description: 'Corte de cabelo personalizado. Oferecemos lavagem gratuita ao término do atendimento.',
    categories: ['populares', 'cabelo'],
    popular: true,
    barberLock: null
  },
  {
    id: 'combo-cabelo-barba',
    name: 'Combo cabelo + Barba (Equipe San José)',
    price: 115,
    duration: '1h 30min',
    description: 'Combo completo de corte de cabelo + barba tradicional com toalha quente.',
    categories: ['populares', 'cabelo', 'barba'],
    popular: true,
    barberLock: null
  },
  {
    id: 'barba-toalha-quente',
    name: 'Barba (com toalha quente)',
    price: 65,
    duration: '40min',
    description: 'Barbear clássico com toalha quente, navalha de precisão e finalização.',
    categories: ['populares', 'barba'],
    popular: true,
    barberLock: null
  },
  {
    id: 'corte-maquina',
    name: 'Corte só com máquina',
    price: 50,
    duration: '30min',
    description: 'Somente com um número de máquina. Degradê não entra nesta opção.',
    categories: ['cabelo'],
    popular: false,
    barberLock: null
  },
  {
    id: 'corte-express-ricardo',
    name: 'CORTE EXPRESS (somente o barbeiro Ricardo)',
    price: 60,
    duration: '30min',
    description: 'Corte tradicional com um número de máquina e acabamento rápido — exclusivo com o barbeiro Ricardo.',
    categories: ['cabelo'],
    popular: false,
    barberLock: 'Barbeiro Ricardo'
  },
  {
    id: 'estilo-beto-oliver',
    name: 'Estilo Beto Oliver (raspar + barba)',
    price: 75,
    duration: '1h',
    description: 'Promoção Beto Oliver: cabelo na máquina zero ou shaver + barba completa.',
    categories: ['cabelo', 'barba'],
    popular: false,
    barberLock: 'Beto Oliver'
  },
  {
    id: 'sobrancelhas',
    name: 'Sobrancelhas',
    price: 20,
    duration: '15min',
    description: 'Limpeza com a navalha e, se necessário, aparamos com a tesoura.',
    categories: ['acabamento'],
    popular: false,
    barberLock: null
  },
  {
    id: 'depilacao-nariz',
    name: 'Depilação de Nariz com cera',
    price: 30,
    duration: '10min',
    description: 'Depilação rápida e higiênica com cera quente.',
    categories: ['acabamento'],
    popular: false,
    barberLock: null
  },
  {
    id: 'pezinho',
    name: '"Pezinho"',
    price: 25,
    duration: '20min',
    description: 'Pezinho do cabelo com máquina + lâmina para manter o corte sempre alinhado.',
    categories: ['cabelo', 'acabamento'],
    popular: false,
    barberLock: null
  },
  {
    id: 'black-mask',
    name: 'Black Mask (limpeza pele)',
    price: 30,
    duration: '30min',
    description: 'Limpeza de pele com máscara negra purificante para renovação facial.',
    categories: ['acabamento'],
    popular: false,
    barberLock: null
  },
  {
    id: 'pigmentacao-barba',
    name: 'Pigmentação na barba',
    price: 40,
    duration: '30min',
    description: 'Realce natural do desenho e cobertura de falhas na barba.',
    categories: ['barba', 'acabamento'],
    popular: false,
    barberLock: null
  }
];

// Schedule: 0 = Sunday, 1..6 = Mon..Sat
const SCHEDULE = {
  0: { name: 'Domingo', open: 14, close: 20 },
  1: { name: 'Segunda-feira', open: 10, close: 22 },
  2: { name: 'Terça-feira', open: 10, close: 22 },
  3: { name: 'Quarta-feira', open: 10, close: 22 },
  4: { name: 'Quinta-feira', open: 10, close: 22 },
  5: { name: 'Sexta-feira', open: 10, close: 22 },
  6: { name: 'Sábado', open: 10, close: 22 }
};

const FULL_ADDRESS = 'Rua Andorra, 500, Loja 224 (Shopping Jardim Oriente), 12235-050, São José dos Campos - SP';

const formatBRL = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// State
let activeFilter = 'todos';
let searchQuery = '';
let lastBookingText = '';

// DOM Elements
const siteHeader = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const servicesGrid = document.getElementById('servicesGrid');
const servicesEmpty = document.getElementById('servicesEmpty');
const serviceSearch = document.getElementById('serviceSearch');
const filterTabs = document.querySelectorAll('.filter-tab');
const toastEl = document.getElementById('toast');

// Booking Modal Elements
const bookingModal = document.getElementById('bookingModal');
const closeBookingBtn = document.getElementById('closeBookingModal');
const bookingForm = document.getElementById('bookingForm');
const bookingServiceSelect = document.getElementById('bookingService');
const bookingBarberSelect = document.getElementById('bookingBarber');
const bookingDateInput = document.getElementById('bookingDate');
const timeSlotsEl = document.getElementById('timeSlots');
const bookingTimeInput = document.getElementById('bookingTime');
const slotHintEl = document.getElementById('slotHint');
const summaryPriceEl = document.getElementById('summaryPrice');
const summaryDurationEl = document.getElementById('summaryDuration');
const bookingConfirmation = document.getElementById('bookingConfirmation');
const confirmDetails = document.getElementById('confirmDetails');
const copyBookingBtn = document.getElementById('copyBookingBtn');
const newBookingBtn = document.getElementById('newBookingBtn');

// Lightbox Elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryButtons = Array.from(document.querySelectorAll('.gallery-item'));
let currentGalleryIndex = 0;

/* ---------- Toast Helper ---------- */
let toastTimeout;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 3000);
}

/* ---------- Header Scroll & Mobile Menu ---------- */
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
});

menuToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileNav.setAttribute('aria-hidden', String(!isOpen));
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  });
});

/* ---------- Live Open / Closed Status ---------- */
function updateBusinessStatus() {
  const now = new Date();
  const day = now.getDay();
  const hourFloat = now.getHours() + now.getMinutes() / 60;
  const todaySchedule = SCHEDULE[day];
  const isOpen = hourFloat >= todaySchedule.open && hourFloat < todaySchedule.close;

  const statusPills = [
    document.getElementById('headerStatus'),
    document.getElementById('hoursStatus')
  ];

  const shortText = isOpen
    ? `Aberto agora • até ${todaySchedule.close}h`
    : hourFloat < todaySchedule.open
      ? `Abre hoje às ${todaySchedule.open}h`
      : `Fechado agora`;

  statusPills.forEach((pill) => {
    if (!pill) return;
    pill.classList.toggle('is-open', isOpen);
    pill.classList.toggle('is-closed', !isOpen);
    const label = pill.querySelector('.status-label');
    if (label) label.textContent = shortText;
  });

  const hoursLiveText = document.getElementById('hoursLiveText');
  if (hoursLiveText) {
    if (isOpen) {
      hoursLiveText.textContent = `Hoje (${todaySchedule.name}): aberto até às ${todaySchedule.close}:00`;
    } else if (hourFloat < todaySchedule.open) {
      hoursLiveText.textContent = `Hoje (${todaySchedule.name}): abrimos às ${todaySchedule.open}:00`;
    } else {
      const tomorrow = SCHEDULE[(day + 1) % 7];
      hoursLiveText.textContent = `Amanhã (${tomorrow.name}): abrimos às ${tomorrow.open}:00`;
    }
  }

  // Highlight today's row
  document.querySelectorAll('#hoursList li').forEach((li) => {
    li.classList.toggle('is-today', Number(li.dataset.day) === day);
  });
}

/* ---------- Services Rendering & Filtering ---------- */
function renderServices() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = SERVICES.filter((service) => {
    const matchesCategory =
      activeFilter === 'todos' || service.categories.includes(activeFilter);
    const matchesSearch =
      !normalizedQuery ||
      service.name.toLowerCase().includes(normalizedQuery) ||
      service.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  servicesGrid.innerHTML = '';

  if (filtered.length === 0) {
    servicesEmpty.hidden = false;
    return;
  }

  servicesEmpty.hidden = true;

  filtered.forEach((service) => {
    const card = document.createElement('article');
    card.className = `service-card${service.popular ? ' is-popular' : ''}`;

    const badges = [];
    if (service.popular) {
      badges.push('<span class="badge-popular">Popular</span>');
    }
    if (service.barberLock) {
      badges.push(`<span class="badge-barber">${service.barberLock}</span>`);
    }

    card.innerHTML = `
      <div class="service-info">
        ${badges.length ? `<div class="service-badges">${badges.join('')}</div>` : ''}
        <h3 class="service-name">${service.name}</h3>
        <p class="service-desc">${service.description}</p>
      </div>
      <div class="service-action">
        <div class="service-price-wrap">
          <span class="service-price">${formatBRL(service.price)}</span>
          <span class="service-duration">${service.duration}</span>
        </div>
        <button type="button" class="btn-reserve" data-book-service="${service.id}">
          Reservar
        </button>
      </div>
    `;

    servicesGrid.appendChild(card);
  });

  servicesGrid.querySelectorAll('[data-book-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookingModal(btn.dataset.bookService);
    });
  });
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    activeFilter = tab.dataset.filter;
    renderServices();
  });
});

serviceSearch.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderServices();
});

/* ---------- Booking Modal Logic ---------- */
function populateBookingServices() {
  bookingServiceSelect.innerHTML = SERVICES.map(
    (s) => `<option value="${s.id}">${s.name} — ${formatBRL(s.price)} (${s.duration})</option>`
  ).join('');
}

function updateBookingSummary() {
  const service = SERVICES.find((s) => s.id === bookingServiceSelect.value) || SERVICES[0];
  summaryPriceEl.textContent = formatBRL(service.price);
  summaryDurationEl.textContent = service.duration;

  if (service.barberLock) {
    bookingBarberSelect.value = service.barberLock;
  }
}

function generateTimeSlots(dateStr) {
  if (!dateStr) return;
  const [y, m, d] = dateStr.split('-').map(Number);
  const selectedDate = new Date(y, m - 1, d);
  const daySched = SCHEDULE[selectedDate.getDay()];

  slotHintEl.textContent = `(${daySched.name}: ${daySched.open}:00 às ${daySched.close}:00)`;

  const slots = [];
  for (let h = daySched.open; h < daySched.close; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
    slots.push(`${String(h).padStart(2, '0')}:30`);
  }

  timeSlotsEl.innerHTML = '';
  bookingTimeInput.value = '';

  slots.forEach((time, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slot-btn';
    btn.textContent = time;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');

    btn.addEventListener('click', () => {
      timeSlotsEl.querySelectorAll('.slot-btn').forEach((b) => {
        b.classList.remove('is-selected');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-checked', 'true');
      bookingTimeInput.value = time;
    });

    if (idx === 0) {
      btn.classList.add('is-selected');
      btn.setAttribute('aria-checked', 'true');
      bookingTimeInput.value = time;
    }

    timeSlotsEl.appendChild(btn);
  });
}

function openBookingModal(serviceId = null) {
  mobileNav.classList.remove('is-open');
  bookingForm.hidden = false;
  bookingConfirmation.hidden = true;

  if (serviceId) {
    bookingServiceSelect.value = serviceId;
  }

  // Default to today's date in YYYY-MM-DD
  const today = new Date();
  const isoToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  bookingDateInput.min = isoToday;
  if (!bookingDateInput.value || bookingDateInput.value < isoToday) {
    bookingDateInput.value = isoToday;
  }

  updateBookingSummary();
  generateTimeSlots(bookingDateInput.value);

  bookingModal.classList.add('is-open');
  bookingModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  bookingModal.classList.remove('is-open');
  bookingModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-booking]').forEach((btn) => {
  btn.addEventListener('click', () => openBookingModal());
});

closeBookingBtn.addEventListener('click', closeBookingModal);
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

bookingServiceSelect.addEventListener('change', updateBookingSummary);
bookingDateInput.addEventListener('change', (e) => generateTimeSlots(e.target.value));

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const service = SERVICES.find((s) => s.id === bookingServiceSelect.value);
  const barber = bookingBarberSelect.value;
  const dateRaw = bookingDateInput.value;
  const time = bookingTimeInput.value;
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();

  if (!time) {
    showToast('Selecione um horário disponível.');
    return;
  }

  const [y, m, d] = dateRaw.split('-');
  const formattedDate = `${d}/${m}/${y}`;

  confirmDetails.innerHTML = `
    <div class="confirm-row"><span>Cliente</span><strong>${name}</strong></div>
    <div class="confirm-row"><span>Contato</span><strong>${phone}</strong></div>
    <div class="confirm-row"><span>Serviço</span><strong>${service.name}</strong></div>
    <div class="confirm-row"><span>Profissional</span><strong>${barber}</strong></div>
    <div class="confirm-row"><span>Data e Horário</span><strong>${formattedDate} às ${time}</strong></div>
    <div class="confirm-row"><span>Valor / Duração</span><strong>${formatBRL(service.price)} • ${service.duration}</strong></div>
    <div class="confirm-row"><span>Local</span><strong>Loja 224 — Shopping Jardim Oriente</strong></div>
  `;

  lastBookingText = `Agendamento Barbería San José\nCliente: ${name} (${phone})\nServiço: ${service.name} (${formatBRL(service.price)} - ${service.duration})\nProfissional: ${barber}\nData: ${formattedDate} às ${time}\nEndereço: ${FULL_ADDRESS}`;

  bookingForm.hidden = true;
  bookingConfirmation.hidden = false;
  showToast('Pré-agendamento confirmado!');
});

copyBookingBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(lastBookingText);
    showToast('Resumo copiado para a área de transferência!');
  } catch {
    showToast('Não foi possível copiar automaticamente.');
  }
});

newBookingBtn.addEventListener('click', () => {
  bookingForm.reset();
  openBookingModal();
});

/* ---------- Copy Address Button ---------- */
const copyAddressBtn = document.getElementById('copyAddressBtn');
if (copyAddressBtn) {
  copyAddressBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      showToast('Endereço copiado!');
    } catch {
      showToast(FULL_ADDRESS);
    }
  });
}

/* ---------- Gallery Lightbox ---------- */
function openLightbox(index) {
  currentGalleryIndex = (index + galleryButtons.length) % galleryButtons.length;
  const target = galleryButtons[currentGalleryIndex];
  lightboxImg.src = target.dataset.gallerySrc;
  lightboxImg.alt = target.dataset.galleryCaption || '';
  lightboxCaption.textContent = target.dataset.galleryCaption || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

galleryButtons.forEach((btn, idx) => {
  btn.addEventListener('click', () => openLightbox(idx));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => openLightbox(currentGalleryIndex - 1));
lightboxNext.addEventListener('click', () => openLightbox(currentGalleryIndex + 1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (bookingModal.classList.contains('is-open')) closeBookingModal();
    if (lightbox.classList.contains('is-open')) closeLightbox();
  }
  if (lightbox.classList.contains('is-open')) {
    if (e.key === 'ArrowLeft') openLightbox(currentGalleryIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentGalleryIndex + 1);
  }
});

/* ---------- Init ---------- */
document.getElementById('currentYear').textContent = new Date().getFullYear();
populateBookingServices();
renderServices();
updateBusinessStatus();
setInterval(updateBusinessStatus, 60000);
