// ─── LOADER ───────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 800);
});

// ─── NAV SCROLL ───────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── MOBILE MENU ──────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobile() { mobileMenu.classList.remove('open'); }

// ─── SCROLL REVEAL ────────────────────────────────────────
const revealEls = () => {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) el.classList.add('visible');
  });
};
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.section-inner > *, .about-grid, .skills-grid, .projects-grid, .edu-timeline, .certs-grid, .hire-grid, .contact-grid, .internship-card').forEach(el => el.classList.add('reveal'));
  revealEls();
  window.addEventListener('scroll', revealEls);
});

// ─── FETCH DATA FROM BACKEND API ──────────────────────────
async function loadPortfolioData() {
  try {
    const res = await fetch('/api/portfolio');
    const json = await res.json();
    if (json.success) {
      renderSkills(json.data.skills);
      renderProjects(json.data.projects);
      renderEducation(json.data.education);
    }
  } catch (err) {
    console.warn('API not available – using static content.');
    renderSkillsFallback();
    renderProjectsFallback();
    renderEducationFallback();
  }
}

// ─── RENDER SKILLS ────────────────────────────────────────
function renderSkills(skills) {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  grid.innerHTML = skills.map(group => `
    <div class="skill-group reveal">
      <div class="skill-group-title">${group.category}</div>
      <div class="skill-pills">
        ${group.items.map(s => `<span class="skill-pill">${s}</span>`).join('')}
      </div>
    </div>
  `).join('');
  revealEls();
}

function renderSkillsFallback() {
  renderSkills([
    { category: "Programming Languages", items: ["Java", "JavaScript"] },
    { category: "Frontend Technologies", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
    { category: "Backend Technologies", items: ["Node.js", "Express.js"] },
    { category: "Databases", items: ["MySQL", "MongoDB", "SQL"] },
    { category: "UI/UX Tools", items: ["Figma", "Wireframing", "Prototyping"] },
    { category: "Dev Tools", items: ["Git", "GitHub", "VS Code"] }
  ]);
}

// ─── RENDER PROJECTS ──────────────────────────────────────
const accentClasses = ['pa-1', 'pa-2', 'pa-3'];

function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = projects.map((p, i) => `
    <div class="project-card reveal">
      <div class="project-accent ${accentClasses[i % 3]}"></div>
      <div class="project-body">
        <div class="project-number">0${i + 1}</div>
        <div class="project-title">${p.title}</div>
        <div class="project-tech">${p.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}</div>
        <p class="project-desc">${p.desc}</p>
        <ul class="project-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        <div class="project-outcome">✦ ${p.outcome}</div>
      </div>
    </div>
  `).join('');
  revealEls();
}

function renderProjectsFallback() {
  renderProjects([
    { title: "Personal Portfolio Website", tech: ["HTML","CSS","JavaScript","Node.js","MongoDB"], desc: "Responsive full-stack portfolio website.", features: ["Responsive design","Dynamic project management","Contact form","Database-driven"], outcome: "Improved full-stack development skills." },
    { title: "Student Management System", tech: ["HTML","CSS","JavaScript"], desc: "Web-based application to manage student records.", features: ["Add & update records","Delete with validation","Interactive UI","Form validation"], outcome: "Enhanced CRUD and frontend skills." },
    { title: "Banking Application", tech: ["Java"], desc: "Banking simulation with secure transactions.", features: ["Account creation","Deposit & withdrawal","Balance inquiry","Secure transactions"], outcome: "Strengthened OOP and problem-solving." }
  ]);
}

// ─── RENDER EDUCATION ─────────────────────────────────────
function renderEducation(edu) {
  const tl = document.getElementById('eduTimeline');
  if (!tl) return;
  tl.innerHTML = edu.map(e => `
    <div class="edu-card reveal">
      <div>
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-school">${e.institution}</div>
        <div class="edu-year">${e.year}</div>
      </div>
      <div class="edu-score-wrap">
        <div class="edu-score">${e.score.split(' ')[0]}</div>
        <div class="edu-score-label">${e.score.includes('CGPA') ? 'CGPA / 10' : 'Percentage'}</div>
      </div>
    </div>
  `).join('');
  revealEls();
}

function renderEducationFallback() {
  renderEducation([
    { degree: "B.E. Computer Science & Engineering", institution: "RMK College of Engineering and Technology", score: "8.03 CGPA", year: "2022–2026" },
    { degree: "Higher Secondary (Class XII)", institution: "Government Higher Secondary School", score: "83.83%", year: "2022" },
    { degree: "Secondary School (Class X)", institution: "Government Girls High School", score: "100%", year: "2020" }
  ]);
}

// ─── CONTACT FORM ─────────────────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let valid = true;
    if (!name) { showError('name', 'Name is required.'); valid = false; }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) { showError('email', 'Valid email required.'); valid = false; }
    if (!subject) { showError('subject', 'Subject is required.'); valid = false; }
    if (!message || message.length < 10) { showError('message', 'Message must be at least 10 characters.'); valid = false; }
    if (!valid) return;

    const btn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    btn.disabled = true;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });
      const data = await res.json();
      showFormMsg(data.message, data.success ? 'success' : 'error');
      if (data.success) form.reset();
    } catch (err) {
      showFormMsg('Unable to send message. Please try emailing directly.', 'error');
    } finally {
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
      btn.disabled = false;
    }
  });
}

function showError(fieldId, msg) {
  document.getElementById(fieldId).classList.add('error');
  document.getElementById(fieldId + 'Error').textContent = msg;
}
function clearErrors() {
  ['name','email','subject','message'].forEach(id => {
    document.getElementById(id).classList.remove('error');
    document.getElementById(id + 'Error').textContent = '';
  });
  const fm = document.getElementById('formMsg');
  fm.style.display = 'none'; fm.className = 'form-message';
}
function showFormMsg(msg, type) {
  const fm = document.getElementById('formMsg');
  fm.textContent = msg; fm.className = `form-message ${type}`;
  fm.style.display = 'block';
  setTimeout(() => { fm.style.display = 'none'; }, 6000);
}

// ─── ACTIVE NAV LINK ON SCROLL ────────────────────────────
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach(s => {
    const top = s.offsetTop - 120;
    const bottom = top + s.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${s.id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < bottom) link.style.color = 'var(--accent2)';
      else link.style.color = '';
    }
  });
});

// ─── INIT ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', loadPortfolioData);
