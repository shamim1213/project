// main.js

// ========== Theme Toggle ========== //
const themeToggleBtn = document.querySelector('.theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const currentTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', currentTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  });
}

// ========== Highlight Active Nav Link ========== //
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  if (window.location.pathname.endsWith(link.getAttribute('href'))) {
    link.classList.add('active');
  }
});

// ========== Back to Top Button ========== //
const backToTopBtn = document.querySelector('.back-to-top');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========== Reveal Animations on Scroll ========== //
const revealEls = document.querySelectorAll('.reveal');
const observer = new window.IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach(el => observer.observe(el));

// ========== Hero Typing Animation ========== //
function animateHeroText() {
  const heroTitle = document.querySelector('.hero-title[data-animate]');
  if (!heroTitle) return;
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      heroTitle.textContent += text[i];
      i++;
      setTimeout(type, 60);
    }
  }
  type();
}
if (document.querySelector('.hero-title[data-animate]')) animateHeroText();

// ========== Projects Page: Dynamic Cards & Modal ========== //
if (window.location.pathname.endsWith('projects.html')) {
  fetch('projects.json')
    .then(res => res.json())
    .then(projects => {
      const grid = document.querySelector('.projects-grid');
      projects.forEach((proj, idx) => {
        const card = document.createElement('div');
        card.className = 'project-card reveal';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Open details for ${proj.title}`);
        card.innerHTML = `
          <img src="${proj.images[0]}" srcset="${proj.images[0]} 1x" alt="${proj.title} screenshot" loading="lazy">
          <div class="card-content">
            <div class="card-title">${proj.title}</div>
            <div class="card-desc">${proj.shortDescription}</div>
            <div class="tech-stack">${proj.techStack.map(t => `<span>${t}</span>`).join('')}</div>
          </div>
        `;
        card.addEventListener('click', () => openModal(proj));
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') openModal(proj);
        });
        grid.appendChild(card);
        observer.observe(card);
      });
    });

  // Modal logic
  const modal = document.querySelector('.modal');
  const modalContent = document.querySelector('.modal-content');
  function openModal(proj) {
    modalContent.innerHTML = `
      <button class="modal-close" aria-label="Close modal">&times;</button>
      <h2>${proj.title}</h2>
      <img src="${proj.images[0]}" srcset="${proj.images[0]} 1x" alt="${proj.title} screenshot" style="width:100%;border-radius:var(--radius);margin-bottom:1rem;" loading="lazy">
      <p>${proj.longDescription}</p>
      <div class="tech-stack" style="margin-bottom:1rem;">${proj.techStack.map(t => `<span>${t}</span>`).join('')}</div>
      <a href="${proj.demoLink}" target="_blank" rel="noopener" class="cta-buttons" style="margin-right:1rem;">Live Demo</a>
      <a href="${proj.repoLink}" target="_blank" rel="noopener" class="cta-buttons">Source Code</a>
    `;
    modal.classList.add('open');
    modalContent.focus();
    // Close modal events
    modal.querySelector('.modal-close').onclick = closeModal;
    modal.onclick = e => { if (e.target === modal) closeModal(); };
    document.onkeydown = e => { if (e.key === 'Escape') closeModal(); };
  }
  function closeModal() {
    modal.classList.remove('open');
    document.onkeydown = null;
  }
}

// ========== Contact Form: Client-side Validation ========== //
if (window.location.pathname.endsWith('contact.html')) {
  const form = document.querySelector('form');
  const status = document.querySelector('#form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Basic validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      status.style.color = 'var(--accent)';
      return;
    }
    // Submit via Formspree (default, see README for EmailJS)
    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(response => {
        if (response.ok) {
          status.textContent = 'Message sent! Thank you.';
          status.style.color = 'var(--primary)';
          form.reset();
        } else {
          status.textContent = 'Oops! Something went wrong.';
          status.style.color = 'var(--accent)';
        }
      })
      .catch(() => {
        status.textContent = 'Network error. Try again later.';
        status.style.color = 'var(--accent)';
      });
  });
}

// ========== Animated Cursor (Homepage) ========== //
(function setupAnimatedCursor() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) return; // Skip on touch devices
  // Enable globally; you can restrict to index if desired
  document.body.classList.add('glossy-cursor');

  const cursorDot = document.createElement('div');
  cursorDot.className = 'cursor-dot';
  const cursorOutline = document.createElement('div');
  cursorOutline.className = 'cursor-outline';
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorOutline);

  let mouseX = -100, mouseY = -100;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  // Smooth follow for outline
  let outlineX = mouseX, outlineY = mouseY;
  function animate() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;
    cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
    requestAnimationFrame(animate);
  }
  animate();

  // Click pulse and trail
  window.addEventListener('mousedown', () => {
    cursorOutline.style.width = '48px';
    cursorOutline.style.height = '48px';
    cursorOutline.style.boxShadow = 'inset 0 0 28px rgba(6,182,212,0.35), 0 0 36px rgba(79,70,229,0.35)';
  });
  window.addEventListener('mouseup', () => {
    cursorOutline.style.width = '36px';
    cursorOutline.style.height = '36px';
    cursorOutline.style.boxShadow = 'inset 0 0 18px rgba(6,182,212,0.25), 0 0 24px rgba(79,70,229,0.2)';
  });

  // Hover effects on interactive elements
  const interactiveSelectors = 'a, button, .project-card, .theme-toggle';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursorOutline.style.width = '54px';
      cursorOutline.style.height = '54px';
      cursorOutline.style.border = '2px solid rgba(6,182,212,0.75)';
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursorOutline.style.width = '36px';
      cursorOutline.style.height = '36px';
      cursorOutline.style.border = '2px solid rgba(79,70,229,0.6)';
    }
  });

  // Trail dots
  function spawnTrail(x, y) {
    const dot = document.createElement('div');
    dot.className = 'cursor-trail-dot';
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 650);
  }
  let trailTick = 0;
  window.addEventListener('mousemove', () => {
    trailTick++;
    if (trailTick % 2 === 0) spawnTrail(mouseX, mouseY);
  });

  // Respect inputs and textareas: show default cursor
  const resetCursor = (el, on) => {
    if (!el) return;
    el.style.cursor = on ? 'text' : '';
  };
  document.addEventListener('focusin', (e) => {
    if (e.target.matches('input, textarea')) {
      document.body.classList.remove('glossy-cursor');
      resetCursor(e.target, true);
    }
  });
  document.addEventListener('focusout', (e) => {
    if (e.target.matches('input, textarea')) {
      document.body.classList.add('glossy-cursor');
      resetCursor(e.target, false);
    }
  });
})();
