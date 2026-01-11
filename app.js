// Health Connect India - main JS

// ----- Utility helpers -----
function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return document.querySelectorAll(selector);
}

// ----- Navigation / SPA behavior -----
function showSection(id) {
  $all('.page-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === id);
  });
  $all('header nav button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.section === id);
  });
}

function setupNavigation() {
  $all('header nav button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.section;
      showSection(id);
    });
  });

  // Cards on home page
  $all('[data-section-link]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-section-link');
      showSection(id);
    });
  });
}

// ----- Health Information -----
const diseases = [
  {
    name: 'Diabetes',
    category: 'Chronic',
    symptoms: 'Increased thirst, frequent urination, fatigue, blurred vision.',
    prevention:
      'Maintain healthy weight, regular exercise, balanced diet, limit sugary foods, regular checkups.',
  },
  {
    name: 'Hypertension (High Blood Pressure)',
    category: 'Chronic',
    symptoms: 'Often no symptoms, sometimes headaches, shortness of breath, nosebleeds.',
    prevention:
      'Low-salt diet, regular physical activity, avoid tobacco and excess alcohol, manage stress, regular BP checks.',
  },
  {
    name: 'Asthma',
    category: 'Respiratory',
    symptoms: 'Wheezing, shortness of breath, chest tightness, coughing at night or early morning.',
    prevention:
      'Avoid triggers like smoke and pollution, follow inhaler plan, regular follow-up with doctor.',
  },
  {
    name: 'Dengue Fever',
    category: 'Infectious',
    symptoms: 'High fever, severe headache, pain behind the eyes, joint and muscle pain, rash.',
    prevention:
      'Prevent mosquito bites, remove standing water, use mosquito nets/repellents, wear full sleeves.',
  },
  {
    name: 'COVID-19',
    category: 'Infectious',
    symptoms: 'Fever, cough, tiredness, loss of taste or smell, sore throat.',
    prevention:
      'Vaccination, mask in crowded places, hand hygiene, avoid close contact with sick people, good ventilation.',
  },
  {
    name: 'Anaemia',
    category: 'Nutritional',
    symptoms: 'Fatigue, weakness, pale skin, dizziness, shortness of breath.',
    prevention:
      'Iron-rich diet (green leafy vegetables, pulses), treat worm infections, iron/folic acid as advised by doctor.',
  },
];

function renderDiseases(filter = '') {
  const container = $('#disease-list');
  if (!container) return;
  const term = filter.trim().toLowerCase();
  container.innerHTML = '';

  diseases
    .filter((d) =>
      !term ? true : d.name.toLowerCase().includes(term) || d.category.toLowerCase().includes(term)
    )
    .forEach((d) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <h2>${d.name}</h2>
        <p class="small-text">Category: ${d.category}</p>
        <p><strong>Common symptoms:</strong> ${d.symptoms}</p>
        <p><strong>Prevention & care:</strong> ${d.prevention}</p>
      `;
      container.appendChild(card);
    });
}

function setupDiseaseSearch() {
  const search = $('#disease-search');
  if (!search) return;
  renderDiseases();
  search.addEventListener('input', () => {
    renderDiseases(search.value);
  });
}

// ----- Chatbot -----
const botIntro =
  'Hi, I am the Health Awareness Bot. I can share general information about common diseases, symptoms, and prevention. I cannot diagnose or treat. In an emergency, contact a doctor or emergency services immediately.';

function addChatMessage(text, sender) {
  const windowEl = $('#chat-window');
  if (!windowEl) return;
  const div = document.createElement('div');
  div.className = `chat-message ${sender}`;
  div.textContent = text;
  windowEl.appendChild(div);
  windowEl.scrollTop = windowEl.scrollHeight;
}

function getBotReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes('emergency') || msg.includes('chest pain') || msg.includes('severe')) {
    return (
      'If you or someone near you has severe symptoms (like chest pain, difficulty breathing, sudden confusion), seek emergency medical help immediately. This chatbot cannot handle emergencies.'
    );
  }

  if (msg.includes('fever') || msg.includes('cough') || msg.includes('cold')) {
    return (
      'For fever or cough, monitor your temperature, drink fluids, and rest. If fever is high, lasts more than 2–3 days, or you have trouble breathing, consult a doctor. You can also check the Health Info section for infections like dengue or COVID-19.'
    );
  }

  if (msg.includes('diabetes')) {
    return (
      'Diabetes management usually includes regular blood sugar checks, medicines/insulin as prescribed, balanced diet, and regular exercise. Visit the Health Info section for more on Diabetes and talk to a doctor for a personalised plan.'
    );
  }

  if (msg.includes('blood pressure') || msg.includes('hypertension')) {
    return (
      'High blood pressure can often be managed with low-salt diet, regular exercise, avoiding tobacco, and medicines prescribed by a doctor. Do regular BP checks and consult a doctor if your readings are high.'
    );
  }

  if (msg.includes('appointment') || msg.includes('doctor') || msg.includes('consult')) {
    return 'You can go to the "Doctors & Appointments" section to see demo doctors across India and book an appointment.';
  }

  if (msg.includes('community') || msg.includes('support') || msg.includes('group')) {
    return 'You can join people with similar conditions in your area in the Community section. Share your experience and learn from others in a respectful way.';
  }

  return (
    'I may not fully understand this question. Try asking about symptoms (e.g. fever, cough, diabetes) or how to prevent common diseases. For specific medical advice, please consult a qualified doctor.'
  );
}

function setupChatbot() {
  addChatMessage(botIntro, 'bot');
  const form = $('#chat-form');
  const input = $('#chat-input');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addChatMessage(text, 'user');
    input.value = '';
    setTimeout(() => {
      const reply = getBotReply(text);
      addChatMessage(reply, 'bot');
    }, 300);
  });
}

// ----- Doctors & Appointments (demo data) -----
const doctors = [
  {
    id: 'd1',
    name: 'Dr. A. Mehta',
    city: 'Mumbai',
    specialty: 'Cardiologist',
    experience: 12,
  },
  {
    id: 'd2',
    name: 'Dr. S. Singh',
    city: 'Delhi',
    specialty: 'General Physician',
    experience: 9,
  },
  {
    id: 'd3',
    name: 'Dr. P. Nair',
    city: 'Kochi',
    specialty: 'Endocrinologist',
    experience: 10,
  },
  {
    id: 'd4',
    name: 'Dr. R. Sharma',
    city: 'Jaipur',
    specialty: 'Pulmonologist',
    experience: 8,
  },
  {
    id: 'd5',
    name: 'Dr. K. Rao',
    city: 'Hyderabad',
    specialty: 'Paediatrician',
    experience: 7,
  },
];

function setupDoctorFilters() {
  const citySelect = $('#filter-city');
  const specSelect = $('#filter-specialty');
  const doctorSelect = $('#appt-doctor');
  if (!citySelect || !specSelect || !doctorSelect) return;

  const cities = [...new Set(doctors.map((d) => d.city))];
  const specialties = [...new Set(doctors.map((d) => d.specialty))];

  cities.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    citySelect.appendChild(opt);
  });

  specialties.forEach((s) => {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    specSelect.appendChild(opt);
  });

  doctors.forEach((d) => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.name} (${d.city} - ${d.specialty})`;
    doctorSelect.appendChild(opt);
  });
}

function renderDoctors() {
  const list = $('#doctor-list');
  const city = $('#filter-city')?.value || '';
  const spec = $('#filter-specialty')?.value || '';
  if (!list) return;

  list.innerHTML = '';
  doctors
    .filter((d) => (!city || d.city === city) && (!spec || d.specialty === spec))
    .forEach((d) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <h2>${d.name}</h2>
        <p class="small-text">${d.city} • ${d.specialty}</p>
        <p>Experience: ${d.experience}+ years</p>
        <p class="small-text">This is demo data for awareness and testing only.</p>
      `;
      list.appendChild(card);
    });
}

function getAppointments() {
  try {
    return JSON.parse(localStorage.getItem('appointments') || '[]');
  } catch {
    return [];
  }
}

function saveAppointments(appts) {
  localStorage.setItem('appointments', JSON.stringify(appts));
}

function setupAppointments() {
  const form = $('#appointment-form');
  const loadBtn = $('#load-appointments');
  if (!form || !loadBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#appt-email').value.trim();
    const doctorId = $('#appt-doctor').value;
    const date = $('#appt-date').value;
    const time = $('#appt-time').value;
    const reason = $('#appt-reason').value.trim();

    if (!email || !doctorId || !date || !time || !reason) return;

    const appts = getAppointments();
    appts.push({
      id: 'a_' + Date.now(),
      email,
      doctorId,
      date,
      time,
      reason,
    });
    saveAppointments(appts);
    alert('Appointment booked (demo). Please contact the clinic directly to confirm.');
    form.reset();
  });

  loadBtn.addEventListener('click', () => {
    const email = $('#appt-view-email').value.trim();
    renderAppointments(email);
  });
}

function renderAppointments(email) {
  const list = $('#appointment-list');
  if (!list) return;
  list.innerHTML = '';
  if (!email) {
    list.innerHTML = '<li>Please enter your email to view appointments.</li>';
    return;
  }
  const appts = getAppointments().filter((a) => a.email === email);
  if (!appts.length) {
    list.innerHTML = '<li>No appointments found for this email.</li>';
    return;
  }
  appts.forEach((a) => {
    const doctor = doctors.find((d) => d.id === a.doctorId);
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${doctor?.name || 'Doctor'}</strong> on ${a.date} at ${a.time}<br />
      <span class="small-text">Reason: ${a.reason}</span>
    `;
    list.appendChild(li);
  });
}

// ----- Auth (demo only) -----
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('users') || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  } catch {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('currentUser');
  }
  updateCurrentUserUI();
}

function updateCurrentUserUI() {
  const el = $('#current-user');
  const user = getCurrentUser();
  if (!el) return;
  if (user) {
    el.textContent = `Logged in as ${user.name} (${user.email})`;
  } else {
    el.textContent = 'Not logged in.';
  }
}

function setupAuth() {
  const signupForm = $('#signup-form');
  const loginForm = $('#login-form');
  const logoutBtn = $('#logout-btn');

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#signup-name').value.trim();
      const email = $('#signup-email').value.trim().toLowerCase();
      const password = $('#signup-password').value;
      if (!name || !email || !password) return;

      const users = getUsers();
      if (users.find((u) => u.email === email)) {
        alert('An account with this email already exists. Please login.');
        return;
      }

      users.push({ name, email, password }); // demo only
      saveUsers(users);
      alert('Account created (demo). You can now login.');
      signupForm.reset();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#login-email').value.trim().toLowerCase();
      const password = $('#login-password').value;
      const users = getUsers();
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) {
        alert('Invalid email or password (demo).');
        return;
      }
      setCurrentUser({ name: user.name, email: user.email });
      alert('Logged in (demo).');
      loginForm.reset();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      setCurrentUser(null);
      alert('Logged out.');
    });
  }

  updateCurrentUserUI();
}

// ----- Community -----
function getCommunityPosts() {
  try {
    return JSON.parse(localStorage.getItem('communityPosts') || '[]');
  } catch {
    return [];
  }
}

function saveCommunityPosts(posts) {
  localStorage.setItem('communityPosts', JSON.stringify(posts));
}

function renderCommunityPosts(filter = {}) {
  const list = $('#community-list');
  if (!list) return;

  const { disease = '', city = '' } = filter;
  const dTerm = disease.trim().toLowerCase();
  const cTerm = city.trim().toLowerCase();

  const posts = getCommunityPosts().filter((p) => {
    const matchesDisease = !dTerm || p.disease.toLowerCase().includes(dTerm);
    const matchesCity = !cTerm || p.city.toLowerCase().includes(cTerm);
    return matchesDisease && matchesCity;
  });

  list.innerHTML = '';
  if (!posts.length) {
    list.innerHTML = '<li>No posts found. Be the first to share your experience.</li>';
    return;
  }

  posts.forEach((p) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${p.disease}</strong> • ${p.city}<br />
      <span class="small-text">by ${p.name || 'Anonymous'} on ${new Date(p.createdAt).toLocaleDateString()} </span>
      <br />${p.message}
    `;
    list.appendChild(li);
  });
}

function setupCommunity() {
  const form = $('#community-form');
  const filterDisease = $('#community-filter-disease');
  const filterCity = $('#community-filter-city');
  if (!form || !filterDisease || !filterCity) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const disease = $('#community-disease').value.trim();
    const city = $('#community-city').value.trim();
    const message = $('#community-message').value.trim();
    if (!disease || !city || !message) return;

    const user = getCurrentUser();
    const posts = getCommunityPosts();
    posts.push({
      id: 'c_' + Date.now(),
      disease,
      city,
      message,
      name: user?.name || 'Anonymous',
      createdAt: Date.now(),
    });
    saveCommunityPosts(posts);
    form.reset();
    renderCommunityPosts({ disease: filterDisease.value, city: filterCity.value });
  });

  const onFilterChange = () => {
    renderCommunityPosts({ disease: filterDisease.value, city: filterCity.value });
  };

  filterDisease.addEventListener('input', onFilterChange);
  filterCity.addEventListener('input', onFilterChange);

  renderCommunityPosts();
}

// ----- Sharing (WhatsApp & SMS) -----
function setupSharing() {
  const textarea = $('#share-message');
  const waLink = $('#share-whatsapp');
  const smsLink = $('#share-sms');
  if (!textarea || !waLink || !smsLink) return;

  function updateLinks() {
    const msg = encodeURIComponent(textarea.value.trim());
    waLink.href = `https://wa.me/?text=${msg}`;
    smsLink.href = `sms:?body=${msg}`;
  }

  textarea.addEventListener('input', updateLinks);
  updateLinks();
}

// ----- Init -----
function init() {
  setupNavigation();
  setupDiseaseSearch();
  setupChatbot();
  setupDoctorFilters();
  renderDoctors();
  setupAppointments();
  setupAuth();
  setupCommunity();
  setupSharing();

  // default to home section
  showSection('home');

  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // re-render doctors when filters change
  ['filter-city', 'filter-specialty'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', renderDoctors);
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
