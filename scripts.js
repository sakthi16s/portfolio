// ===== PROFESSIONAL DEVELOPER PORTFOLIO - JAVASCRIPT =====

// ===== PRELOADER =====
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader && !preloader.classList.contains('fade-out')) {
    preloader.classList.add('fade-out');
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }
}

window.addEventListener('load', () => {
  setTimeout(hidePreloader, 600);
});

// Fallback: auto-dismiss preloader after 1.8s in case any external resource hangs
setTimeout(hidePreloader, 1800);

// ===== AOS INITIALIZATION =====
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: true,
    offset: 100
  });
}

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  if (!themeToggle) return;
  const icon = themeToggle.querySelector('i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// ===== TYPING EFFECT =====
const roles = [
  'Full Stack Developer',
  'Python Developer',
  'Frontend Developer',
  //'Backend Developer',
  //'Spring Boot Expert',
  //'Microservices Architect',
  //'API Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

function typeRole() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let timeout = isDeleting ? deletingSpeed : typingSpeed;

  if (!isDeleting && charIndex === currentRole.length) {
    timeout = pauseTime;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    timeout = 500;
  }

  setTimeout(typeRole, timeout);
}

// Start typing effect
setTimeout(typeRole, 1000);

// ===== NAVIGATION =====
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navBackdrop = document.getElementById('nav-backdrop');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.getElementById('header');
const scrollTop = document.getElementById('scroll-top');
const sections = document.querySelectorAll('section[id]');

function openMobileMenu() {
  if (navMenu) navMenu.classList.add('show-menu');
  if (navBackdrop) navBackdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (navMenu) navMenu.classList.remove('show-menu');
  if (navBackdrop) navBackdrop.classList.remove('show');
  document.body.style.overflow = '';
}

// Mobile menu
if (navToggle) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    openMobileMenu();
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    closeMobileMenu();
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener('click', () => {
    closeMobileMenu();
  });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (navMenu && navMenu.classList.contains('show-menu')) {
    if (!navMenu.contains(e.target) && navToggle && !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  }
});

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu && navMenu.classList.contains('show-menu')) {
    closeMobileMenu();
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    closeMobileMenu();
  });
});

// Scroll header & scroll top
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scroll-header');
  } else {
    header.classList.remove('scroll-header');
  }

  if (window.scrollY > 400) {
    scrollTop.classList.add('show');
  } else {
    scrollTop.classList.remove('show');
  }
});

// Active link on scroll
function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');
    const navLink = document.querySelector('.nav-link[href*="' + sectionId + '"]');

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
}

window.addEventListener('scroll', scrollActive);

// Smooth scroll (safe against empty or '#' hrefs)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    try {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    } catch (err) {
      // Ignore invalid selector
    }
  });
});

// ===== PAGE VISIBILITY =====
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === "visible") {
    document.title = "Sakthi S Portfolio";
  } else {
    document.title = "Come Back!";
  }
});

// ===== PROJECTS DATA =====
let allProjects = [];

// Fallback default projects in case fetch fails on file:// protocol
const DEFAULT_PROJECTS = [
  {
    "name": "NutriTrack AI – Smart Anganwadi Monitoring System",
    "desc": "Web platform for Anganwadi centres to monitor child nutrition, growth analytics, attendance, and vaccination schedules.",
    "points": [
      "Role-based dashboards for Admin, Anganwadi Workers & Parents",
      "WHO growth chart analytics & automated vaccination reminders"
    ],
    "image": "nutritrack_ai.jpg",
    "stacks": "React.js, Tailwind CSS, Node.js, Express.js, MongoDB",
    "featured": true,
    "category": "fullstack",
    "links": {
      "view": "https://github.com/sakthi16s",
      "code": "https://github.com/sakthi16s"
    }
  },
  {
    "name": "Centralized Digital Car Rental System",
    "desc": "Full-stack vehicle booking and rental platform with real-time fleet availability and location-based search.",
    "points": [
      "Location-based vehicle search with real-time availability",
      "Streamlined booking workflow & intuitive admin dashboard"
    ],
    "image": "car_rental_system.jpg",
    "stacks": "HTML, CSS, JavaScript, Python, MySQL, MongoDB, GitHub",
    "featured": true,
    "category": "fullstack",
    "links": {
      "view": "https://github.com/sakthi16s",
      "code": "https://github.com/sakthi16s"
    }
  },
  {
    "name": "SkillMatch AI – AI-Powered Job Matching Platform",
    "desc": "AI platform to assess technical skills, analyze ATS resumes, discover matching jobs, and track applications.",
    "points": [
      "Timed skill assessments & ATS resume analysis with explainable match scores",
      "Personalized job matching & application tracking for Students and Recruiters"
    ],
    "image": "skillmatch_ai.jpg",
    "stacks": "React.js, TypeScript, Tailwind CSS, Python, FastAPI, SQLAlchemy, MySQL",
    "featured": true,
    "category": "ai",
    "links": {
      "view": "https://github.com/sakthi16s",
      "code": "https://github.com/sakthi16s"
    }
  }
];

// Fetch projects from JSON with fallback
async function fetchProjects() {
  try {
    const response = await fetch('./projects/projects.json');
    if (response.ok) {
      allProjects = await response.json();
    } else {
      allProjects = DEFAULT_PROJECTS;
    }
  } catch (error) {
    console.warn('Loading fallback projects:', error);
    allProjects = DEFAULT_PROJECTS;
  }
  displayFeaturedProjects();
  displayAllProjects('all');
  setupFilterButtons();
}

// Display featured projects (homepage)
function displayFeaturedProjects() {
  const container = document.getElementById('featured-container');
  if (!container) return;

  // Get featured projects (prioritize Sakthi's projects first)
  const featuredProjects = allProjects.filter(p => p.featured).slice(0, 4);

  let html = '';
  featuredProjects.forEach(project => {
    html += createProjectCard(project, true);
  });

  // Add "View All Projects" button pointing to project.html
  html += `
    <div class="featured-cta">
      <a href="project.html" class="btn btn-outline btn-view-all">
        <i class="fas fa-th-large"></i> View All Projects
      </a>
    </div>
  `;

  container.innerHTML = html;
}

// Display all projects with optional filter
function displayAllProjects(filter = 'all') {
  const container = document.getElementById('projects-container');
  if (!container) return;

  let filteredProjects = allProjects;

  if (filter !== 'all') {
    filteredProjects = allProjects.filter(p => {
      if (p.category === filter) return true;
      if (filter === 'fullstack' && (p.category === 'fullstack' || (p.stacks && p.stacks.toLowerCase().includes('react') && (p.stacks.toLowerCase().includes('node') || p.stacks.toLowerCase().includes('fastapi') || p.stacks.toLowerCase().includes('python'))))) return true;
      if (filter === 'python' && p.stacks && p.stacks.toLowerCase().includes('python')) return true;
      if (filter === 'frontend' && (p.category === 'frontend' || p.category === 'fullstack')) return true;
      if (filter === 'backend' && (p.category === 'backend' || p.category === 'fullstack')) return true;
      if (filter === 'ai' && (p.category === 'ai' || (p.name && p.name.toLowerCase().includes('ai')))) return true;
      return false;
    });
  }

  let html = '';
  filteredProjects.forEach(project => {
    html += createProjectCard(project, false);
  });

  container.innerHTML = html;

  // Add animation
  const cards = container.querySelectorAll('.project-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 80);
  });
}

// Create project card HTML
function createProjectCard(project, isFeatured) {
  let imageUrl = project.image;
  if (!imageUrl.startsWith('http') && !imageUrl.startsWith('./') && !imageUrl.startsWith('/')) {
    imageUrl = `./Assets/images/projects/${project.image}`;
  }

  // Bullet points (compact: max 2 key highlights)
  const displayPoints = (project.points && project.points.length > 0) ? project.points.slice(0, 2) : [];
  const pointsHtml = displayPoints.length > 0
    ? `<ul class="project-bullets">
        ${displayPoints.map(pt => `<li><i class="fas fa-check-circle"></i> <span>${pt}</span></li>`).join('')}
       </ul>`
    : '';

  const categoryMap = {
    'fullstack': 'Full Stack',
    'ai': 'AI / ML',
    'frontend': 'Frontend',
    'backend': 'Backend',
    'python': 'Python',
    'desktop': 'Desktop'
  };
  const categoryLabel = categoryMap[project.category] || project.category;

  return `
    <article class="project-card ${project.featured ? 'featured-card' : ''}" data-category="${project.category}">
      <div class="project-image-wrapper">
        <img src="${imageUrl}" alt="${project.name}" class="project-image" loading="lazy" onerror="this.onerror=null; this.src='./asserts/projects/${project.image}';">
        <div class="project-overlay">
          <a href="${project.links.view}" target="_blank" rel="noopener noreferrer" class="project-icon" title="View Project">
            <i class="fas fa-external-link-alt"></i>
          </a>
          <a href="${project.links.code}" target="_blank" rel="noopener noreferrer" class="project-icon" title="View Code">
            <i class="fab fa-github"></i>
          </a>
        </div>
      </div>
      <div class="project-content">
        <div class="project-header-row">
          <span class="project-category">${categoryLabel}</span>
          ${project.featured ? '<span class="project-featured-badge"><i class="fas fa-star"></i> Featured</span>' : ''}
        </div>
        <h3 class="project-title">${project.name}</h3>
        <p class="project-description">${project.desc}</p>
        ${pointsHtml}
        <div class="project-tech">
          ${project.stacks.split(',').map(tech => `<span>${tech.trim()}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${project.links.view}" target="_blank" rel="noopener noreferrer" class="project-link">
            <i class="fas fa-external-link-alt"></i> View Details
          </a>
          <a href="${project.links.code}" target="_blank" rel="noopener noreferrer" class="project-link">
            <i class="fab fa-github"></i> GitHub
          </a>
        </div>
      </div>
    </article>
  `;
}

// Setup filter buttons
function setupFilterButtons() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');
      // Filter projects
      const filter = btn.dataset.filter;
      displayAllProjects(filter);
    });
  });
}

// Setup interactive skills tabs (Design 2)
function setupSkillsTabs() {
  const tabBtns = document.querySelectorAll('.skill-tab-btn');
  const cards = document.querySelectorAll('.skill-card');
  if (!tabBtns.length || !cards.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Deactivate all buttons
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      // Activate clicked button
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      let visibleIndex = 0;

      cards.forEach(card => {
        const category = card.dataset.category;
        const matches = (filter === 'all' || category === filter);

        if (matches) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px) scale(0.97)';
          const delay = visibleIndex * 20;
          visibleIndex++;
          setTimeout(() => {
            card.style.transition = 'opacity 0.28s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, delay);
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

// Initialize
fetchProjects();
setupSkillsTabs();

// ===== CONTACT FORM (Email Validity & Originality Verification + Web3Forms) =====
const contactForm = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailBadge = document.getElementById('email-badge');
const emailSpinner = document.getElementById('email-spinner');
const emailIcon = document.getElementById('email-icon');
const emailFeedback = document.getElementById('email-feedback');

// Trusted major mail providers (known to have valid active MX records)
const TRUSTED_EMAIL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.co.uk', 'yahoo.co.in',
  'hotmail.com', 'outlook.com', 'live.com', 'msn.com', 'icloud.com', 'me.com', 'mac.com',
  'proton.me', 'protonmail.com', 'zoho.com', 'aol.com', 'mail.com', 'gmx.com',
  'yandex.com', 'fastmail.com', 'rediffmail.com', 'hey.com'
]);

// Known disposable / burner / temporary email domains
const DISPOSABLE_DOMAINS = new Set([
  'tempmail.com', 'temp-mail.org', 'tempmail.net', '10minutemail.com', '10minutemail.net',
  '10minutemail.org', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org',
  'guerrillamail.biz', 'guerrillamail.info', 'guerrillamailblock.com', 'grr.la',
  'mailinator.com', 'mailinator2.com', 'yopmail.com', 'yopmail.net', 'yopmail.fr',
  'throwawaymail.com', 'trashmail.com', 'trashmail.net', 'trashmail.me', 'trashmail.org',
  'getnada.com', 'nada.ltd', 'sharklasers.com', 'dispostable.com', 'emailondeck.com',
  'burnermail.io', 'mohmal.com', 'crazymailing.com', 'dropmail.me', 'inboxkitten.com',
  'fakemailgenerator.com', 'generator.email', 'mytemp.email', 'fakemail.net', 'mintemail.com',
  'zillamail.com', 'pokemail.net', 'spam4.me', 'tempail.com', 'tempmailaddress.com',
  'maildrop.cc', 'mailcatch.com', 'harakirimail.com', 'fakeinbox.com', 'mytempemail.com',
  'discard.email', 'spambog.com', 'tempr.email', 'discardmail.com', 'jetable.org',
  'dayrep.com', 'teleworm.us', 'armyspy.com', 'cuvox.de', 'fleckens.hu', 'gustr.com',
  'jourrapide.com', 'rhyta.com', 'superrito.com', 'einrot.com', 'mailsac.com',
  'inboxbear.com', 'getairmail.com', 'crazymail.com', 'mytempmail.com', 'disposablemail.com'
]);

// Common domain typos with accurate suggestions
const DOMAIN_TYPOS = {
  'gmai.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmaul.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'hotmali.com': 'hotmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yaho.co': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'outloo.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'iclod.com': 'icloud.com',
  'icluod.com': 'icloud.com',
  'protonmai.com': 'protonmail.com'
};

// Cache to prevent duplicate DNS checks
const emailVerificationCache = new Map();

// Helper to update email input validation UI
function updateEmailUI(status, message, suggestion = null) {
  if (!emailInput) return;

  // Clear previous state classes
  emailInput.classList.remove('email-status-valid', 'email-status-invalid', 'email-status-warning', 'email-status-checking');

  if (!status) {
    if (emailBadge) emailBadge.style.display = 'none';
    if (emailSpinner) emailSpinner.style.display = 'none';
    if (emailIcon) emailIcon.style.display = 'none';
    if (emailFeedback) {
      emailFeedback.innerHTML = '';
      emailFeedback.className = 'email-feedback';
    }
    return;
  }

  emailInput.classList.add(`email-status-${status}`);

  if (emailSpinner) {
    emailSpinner.style.display = status === 'checking' ? 'inline-flex' : 'none';
  }

  if (emailIcon) {
    if (status === 'checking') {
      emailIcon.style.display = 'none';
    } else {
      emailIcon.style.display = 'inline-flex';
      emailIcon.className = `email-status-icon ${status}`;
      if (status === 'valid') {
        emailIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
      } else if (status === 'warning') {
        emailIcon.innerHTML = '<i class="fas fa-question-circle"></i>';
      } else {
        emailIcon.innerHTML = '<i class="fas fa-times-circle"></i>';
      }
    }
  }

  if (emailBadge) {
    if (status === 'valid') {
      emailBadge.style.display = 'none';
      emailBadge.innerHTML = '';
    } else {
      emailBadge.style.display = 'inline-flex';
      emailBadge.className = `email-validation-badge ${status}`;
      if (status === 'checking') {
        emailBadge.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Checking';
      } else if (status === 'warning') {
        emailBadge.innerHTML = '<i class="fas fa-info-circle"></i> Suggestion';
      } else {
        emailBadge.innerHTML = '<i class="fas fa-exclamation-circle"></i> Invalid';
      }
    }
  }

  if (emailFeedback) {
    if (status === 'valid') {
      emailFeedback.innerHTML = '';
      emailFeedback.className = 'email-feedback';
    } else {
      emailFeedback.className = `email-feedback ${status}`;
      if (suggestion) {
        emailFeedback.innerHTML = `<span>${message}</span> <button type="button" class="email-typo-btn" onclick="applyEmailSuggestion('${suggestion}')"><i class="fas fa-magic"></i> Use ${suggestion}</button>`;
      } else {
        emailFeedback.innerHTML = `<span>${message}</span>`;
      }
    }
  }
}

// Function to apply suggested email typo fix
window.applyEmailSuggestion = function(suggestedEmail) {
  if (!emailInput) return;
  emailInput.value = suggestedEmail;
  triggerEmailVerification(true);
  emailInput.focus();
};

// Core verification function
async function verifySenderEmail(rawEmail) {
  const email = (rawEmail || '').trim().toLowerCase();
  if (!email) {
    return { valid: false, status: 'invalid', message: 'Email address is required.' };
  }

  // Return cached result if already verified
  if (emailVerificationCache.has(email)) {
    return emailVerificationCache.get(email);
  }

  // Length check (RFC 5321)
  if (email.length > 254) {
    const res = { valid: false, status: 'invalid', message: 'Email address exceeds maximum length of 254 characters.' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // Check structure (@ symbol)
  const parts = email.split('@');
  if (parts.length !== 2) {
    const res = { valid: false, status: 'invalid', message: 'Email must contain exactly one "@" symbol.' };
    emailVerificationCache.set(email, res);
    return res;
  }

  const [localPart, domain] = parts;
  if (!localPart || !domain) {
    const res = { valid: false, status: 'invalid', message: 'Please provide both username and domain.' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // Local part constraints
  if (localPart.length > 64) {
    const res = { valid: false, status: 'invalid', message: 'Email username cannot exceed 64 characters.' };
    emailVerificationCache.set(email, res);
    return res;
  }
  if (localPart.startsWith('.') || localPart.endsWith('.')) {
    const res = { valid: false, status: 'invalid', message: 'Username cannot start or end with a dot.' };
    emailVerificationCache.set(email, res);
    return res;
  }
  if (localPart.includes('..') || domain.includes('..')) {
    const res = { valid: false, status: 'invalid', message: 'Email cannot contain consecutive dots.' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // RFC 5322 syntax regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailRegex.test(email)) {
    const res = { valid: false, status: 'invalid', message: 'Invalid email syntax (e.g. name@example.com).' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // TLD validation
  const domainParts = domain.split('.');
  const tld = domainParts[domainParts.length - 1];
  if (tld.length < 2 || !/^[a-z]+$/.test(tld)) {
    const res = { valid: false, status: 'invalid', message: 'Invalid domain extension (e.g. .com, .org, .in).' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // 1. Check common domain typos
  if (DOMAIN_TYPOS[domain]) {
    const suggested = `${localPart}@${DOMAIN_TYPOS[domain]}`;
    return {
      valid: false,
      status: 'warning',
      isTypo: true,
      suggestion: suggested,
      message: `Did you mean ${suggested}?`
    };
  }

  // 2. Check dummy / placeholder emails
  const dummyUsers = ['test', 'testing', 'fake', 'admin', 'asdf', 'qwerty', '123456', 'noreply', 'sample', 'demo', 'null', 'none', 'example'];
  const dummyDomains = ['test.com', 'example.com', 'sample.com', 'domain.com', 'fake.com', 'abc.com', 'xyz.com'];
  if (dummyUsers.includes(localPart) && dummyDomains.includes(domain)) {
    const res = { valid: false, status: 'invalid', message: 'Please enter your genuine personal or work email address.' };
    emailVerificationCache.set(email, res);
    return res;
  }
  if (domain === 'example.com' || domain === 'example.org' || domain === 'example.net') {
    const res = { valid: false, status: 'invalid', message: 'Example domains cannot receive emails. Please enter your real email.' };
    emailVerificationCache.set(email, res);
    return res;
  }
  if (email === 'sakthisenthil9288@gmail.com') {
    const res = { valid: false, status: 'invalid', message: 'Please enter your own email address so I can get back to you.' };
    emailVerificationCache.set(email, res);
    return res;
  }
  if (/^(.)\1{4,}@/.test(email)) {
    const res = { valid: false, status: 'invalid', message: 'Please enter a genuine, active email address.' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // 3. Check disposable / temporary email services
  if (DISPOSABLE_DOMAINS.has(domain)) {
    const res = {
      valid: false,
      status: 'invalid',
      isDisposable: true,
      message: 'Temporary/disposable emails are not allowed. Please provide your original email address.'
    };
    emailVerificationCache.set(email, res);
    return res;
  }

  // 4. Trusted domains check (fast path)
  if (TRUSTED_EMAIL_DOMAINS.has(domain)) {
    const res = { valid: true, original: true, status: 'valid', message: 'Verified original email address.' };
    emailVerificationCache.set(email, res);
    return res;
  }

  // 5. Real DNS MX lookup via Cloudflare DoH & Google DoH
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`, {
      headers: { 'Accept': 'application/dns-json' },
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      
      // Status 3 is NXDOMAIN (domain doesn't exist)
      if (data.Status === 3) {
        const out = { valid: false, status: 'invalid', message: `Domain "${domain}" does not exist.` };
        emailVerificationCache.set(email, out);
        return out;
      }

      // Check MX records
      if (data.Answer && data.Answer.length > 0) {
        const mxRecords = data.Answer.filter(ans => ans.type === 15);
        if (mxRecords.length > 0) {
          // Check RFC 7505 Null MX (e.g. data = "0 ." or ".")
          const isNullMx = mxRecords.some(ans => !ans.data || ans.data.trim() === '.' || ans.data.trim() === '0 .');
          if (isNullMx) {
            const out = { valid: false, status: 'invalid', message: `Domain "${domain}" is configured not to accept emails.` };
            emailVerificationCache.set(email, out);
            return out;
          }
          const out = { valid: true, original: true, status: 'valid', message: 'Verified domain with active mail servers.' };
          emailVerificationCache.set(email, out);
          return out;
        }
      }

      // Fallback check: query A record if domain has no MX
      const aRes = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=A`, {
        headers: { 'Accept': 'application/dns-json' }
      });
      if (aRes.ok) {
        const aData = await aRes.json();
        if (aData.Status === 3 || !aData.Answer || aData.Answer.length === 0) {
          const out = { valid: false, status: 'invalid', message: `Domain "${domain}" has no mail servers configured.` };
          emailVerificationCache.set(email, out);
          return out;
        }
        const out = { valid: true, original: true, status: 'valid', message: 'Verified domain address.' };
        emailVerificationCache.set(email, out);
        return out;
      }
    }
  } catch (err) {
    // Attempt fallback to Google DNS if Cloudflare DNS failed
    try {
      const gRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`);
      if (gRes.ok) {
        const gData = await gRes.json();
        if (gData.Status === 3) {
          const out = { valid: false, status: 'invalid', message: `Domain "${domain}" does not exist.` };
          emailVerificationCache.set(email, out);
          return out;
        }
        if (gData.Answer && gData.Answer.length > 0) {
          const hasMx = gData.Answer.some(ans => ans.type === 15 && ans.data && ans.data.trim() !== '.' && ans.data.trim() !== '0 .');
          if (hasMx) {
            const out = { valid: true, original: true, status: 'valid', message: 'Verified domain with active mail servers.' };
            emailVerificationCache.set(email, out);
            return out;
          }
        }
      }
    } catch (gErr) {
      // If network/offline prevents DNS lookup, gracefully validate syntax and domain structure
      console.warn('DNS lookup inconclusive, passed syntax checks:', gErr);
      const out = { valid: true, original: true, status: 'valid', message: 'Valid email address format.' };
      return out;
    }
  }

  const result = { valid: true, original: true, status: 'valid', message: 'Valid email address.' };
  emailVerificationCache.set(email, result);
  return result;
}

// Debounced live email verification
let emailDebounceTimer = null;
let currentVerificationId = 0;

async function triggerEmailVerification(immediate = false) {
  if (!emailInput) return;
  const val = emailInput.value.trim();

  clearTimeout(emailDebounceTimer);

  if (!val) {
    updateEmailUI(null);
    return;
  }

  // Pre-check: if no @ yet, don't show error while user is still typing username
  if (!immediate && !val.includes('@')) {
    updateEmailUI(null);
    return;
  }

  const runVerification = async () => {
    const thisId = ++currentVerificationId;
    updateEmailUI('checking', 'Verifying email validity & authenticity...');

    const res = await verifySenderEmail(val);

    // If another verification started in the meantime, ignore this stale result
    if (thisId !== currentVerificationId) return;

    updateEmailUI(res.status, res.message, res.suggestion);
  };

  if (immediate) {
    await runVerification();
  } else {
    emailDebounceTimer = setTimeout(runVerification, 400);
  }
}

// Attach listeners to email input
if (emailInput) {
  emailInput.addEventListener('input', () => triggerEmailVerification(false));
  emailInput.addEventListener('blur', () => triggerEmailVerification(true));
  emailInput.addEventListener('paste', () => setTimeout(() => triggerEmailVerification(true), 50));
}

// Reset contact form & validation UI helper
function resetContactForm() {
  if (contactForm) contactForm.reset();
  updateEmailUI(null);
}

// Form Submission Handler
if (contactForm) {
  if (window.location.protocol === 'file:') {
    console.warn('Web3Forms AJAX submissions may fail when running directly from a file:// URL. Please run your project on a local server or a hosted domain.');
  }

  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Get form values
    const name = this.querySelector('input[name="name"]').value.trim();
    const email = this.querySelector('input[name="email"]').value.trim();
    const subject = this.querySelector('input[name="subject"]').value.trim() || 'Portfolio Contact';
    const message = this.querySelector('textarea[name="message"]').value.trim();
    
    // Web3Forms botcheck (honeypot check)
    const botcheck = this.querySelector('input[name="botcheck"]');
    if (botcheck && botcheck.checked) return;

    // Basic required validation
    if (!name || !email || !message) {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }

    // Comprehensive Validity & Originality Verification
    submitBtn.innerHTML = '<i class="fas fa-shield-alt fa-spin"></i> Verifying Email...';
    submitBtn.disabled = true;

    const emailCheck = await verifySenderEmail(email);
    updateEmailUI(emailCheck.status, emailCheck.message, emailCheck.suggestion);

    if (!emailCheck.valid) {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      if (emailInput) emailInput.focus();
      
      const errorMsg = emailCheck.isDisposable
        ? 'Disposable or temporary emails are not accepted. Please provide your original email address.'
        : (emailCheck.message || 'Please enter a valid and original email address.');
      
      showNotification(errorMsg, 'error');
      return;
    }

    // Check if user replaced placeholder key
    const accessKey = this.querySelector('input[name="access_key"]').value;
    if (accessKey === 'YOUR_ACCESS_KEY_HERE') {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      showNotification('Please configure your Web3Forms Access Key first.', 'error');
      return;
    }

    // Show sending state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    try {
      const formData = new FormData(contactForm);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      });

      const data = await response.json();
      console.log('Web3Forms response:', data);

      if (response.status === 200 || data.success) {
        showNotification('Message sent successfully! I\'ll respond soon.', 'success');
        resetContactForm();
      } else {
        showNotification(data.message || 'Failed to send. Please try again or email directly.', 'error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showNotification('Connection error. Please try again.', 'error');
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Popup notification function
function showNotification(msg, type) {
  // Remove existing popup
  const existing = document.querySelector('.popup-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'popup-overlay';

  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  const title = type === 'success' ? 'Success!' : 'Oops!';

  overlay.innerHTML = `
    <div class="popup-box ${type}">
      <div class="popup-icon">
        <i class="fas ${icon}"></i>
      </div>
      <h3 class="popup-title">${title}</h3>
      <p class="popup-msg">${msg}</p>
      <button class="popup-btn" onclick="this.closest('.popup-overlay').remove()">OK</button>
    </div>
  `;

  document.body.appendChild(overlay);

  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  // Auto close after 5 seconds
  setTimeout(() => {
    if (overlay.parentNode) overlay.remove();
  }, 5000);
}

// ===== CERTIFICATES & LIGHTBOX MODAL =====
function initCertificates() {
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = Array.from(document.querySelectorAll('.cert-card'));
  const modal = document.getElementById('certModal');
  if (!modal || !certCards.length) return;

  const backdrop = document.getElementById('certModalBackdrop');
  const closeBtn = document.getElementById('certModalClose');
  const prevBtn = document.getElementById('certModalPrev');
  const nextBtn = document.getElementById('certModalNext');
  const mediaPane = document.getElementById('certModalMedia');
  const issuerBadge = document.getElementById('certModalIssuer');
  const modalTitle = document.getElementById('certModalTitle');
  const modalDate = document.getElementById('certModalDate');
  const credIdBox = document.getElementById('certModalCredId');
  const skillsBox = document.getElementById('certModalSkills');
  const verifyBtn = document.getElementById('certModalVerifyBtn');
  const downloadBtn = document.getElementById('certModalDownloadBtn');

  let currentVisibleCards = [...certCards];
  let currentIndex = 0;

  // 1. Filter tabs logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter') || 'all';

      currentVisibleCards = [];
      certCards.forEach(card => {
        const cat = card.getAttribute('data-category') || '';
        const matches = (filter === 'all') || cat.split(' ').includes(filter);

        if (matches) {
          card.classList.remove('cert-hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
          currentVisibleCards.push(card);
        } else {
          card.classList.add('cert-hidden');
        }
      });
    });
  });

  // 2. Open Modal logic
  function openModal(index) {
    if (index < 0 || index >= currentVisibleCards.length) return;
    currentIndex = index;
    const card = currentVisibleCards[currentIndex];

    const title = card.getAttribute('data-title') || '';
    const issuer = card.getAttribute('data-issuer') || '';
    const date = card.getAttribute('data-date') || '';
    const file = card.getAttribute('data-file') || '';
    const type = card.getAttribute('data-type') || 'image';
    const id = card.getAttribute('data-id') || 'Verified Credential';
    const verify = card.getAttribute('data-verify') || file;
    const skills = card.getAttribute('data-skills') || '';

    // Populate Info
    modalTitle.textContent = title;
    issuerBadge.innerHTML = `<i class="fas fa-certificate"></i> ${issuer}`;
    modalDate.innerHTML = `<i class="far fa-calendar-alt"></i> Issued: ${date}`;
    credIdBox.textContent = id;

    // Skills
    skillsBox.innerHTML = '';
    if (skills) {
      skills.split(',').forEach(s => {
        const chip = document.createElement('span');
        chip.className = 'cert-modal-skill-chip';
        chip.textContent = s.trim();
        skillsBox.appendChild(chip);
      });
    }

    // Media
    mediaPane.innerHTML = '';
    if (type === 'pdf') {
      const iframe = document.createElement('iframe');
      iframe.src = file;
      iframe.className = 'cert-modal-iframe';
      iframe.title = title;
      mediaPane.appendChild(iframe);
    } else {
      const img = document.createElement('img');
      img.src = file;
      img.alt = title;
      img.className = 'cert-modal-img';
      mediaPane.appendChild(img);
    }

    // Actions
    verifyBtn.href = verify;
    downloadBtn.href = file;

    // Show modal
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('active')) {
        mediaPane.innerHTML = '';
      }
    }, 300);
  }

  function showNext() {
    if (currentVisibleCards.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentVisibleCards.length;
    openModal(currentIndex);
  }

  function showPrev() {
    if (currentVisibleCards.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentVisibleCards.length) % currentVisibleCards.length;
    openModal(currentIndex);
  }

  // Attach card triggers
  certCards.forEach(card => {
    const mediaWrap = card.querySelector('.cert-media-wrap');
    const viewBtn = card.querySelector('.btn-cert-view');

    const triggerOpen = (e) => {
      e.preventDefault();
      const idx = currentVisibleCards.indexOf(card);
      if (idx !== -1) {
        openModal(idx);
      } else {
        currentVisibleCards = [...certCards];
        openModal(certCards.indexOf(card));
      }
    };

    if (mediaWrap) mediaWrap.addEventListener('click', triggerOpen);
    if (viewBtn) viewBtn.addEventListener('click', triggerOpen);
  });

  // Modal controls
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (nextBtn) nextBtn.addEventListener('click', showNext);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);

  // Keyboard navigation (ESC, Left, Right)
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    }
  });
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCertificates);
} else {
  initCertificates();
}

// ===== CONSOLE MESSAGE =====
console.log('%c Sakthi S', 'color: #667eea; font-size: 24px; font-weight: bold;');
console.log('%c Full Stack Web Developer', 'color: #8b949e; font-size: 14px;');
console.log('%c Contact: sakthisenthil9288@gmail.com', 'color: #667eea; font-size: 12px;');