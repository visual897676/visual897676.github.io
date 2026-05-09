/* ═══════════════════════════════════════════════════════════
   script.js — Abdul Rehman Ali Sagheer | Cyber Portfolio
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════
   1. THEME TOGGLE
   ════════════════════════════════ */
const modeToggle = document.getElementById('modeToggle');
const sunIcon    = document.getElementById('sunIcon');
const moonIcon   = document.getElementById('moonIcon');
const html       = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);

  if (theme === 'dark') {
    sunIcon.classList.remove('active-icon');
    moonIcon.classList.add('active-icon');
  } else {
    moonIcon.classList.remove('active-icon');
    sunIcon.classList.add('active-icon');
  }
}

// Load saved theme (default: dark — cyber look)
const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

modeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});


/* ════════════════════════════════
   2. HAMBURGER / MOBILE NAV
   ════════════════════════════════ */
const hamburger     = document.getElementById('hamburger');
const mobileNav     = document.getElementById('mobileNav');
const mobileNavClose= document.getElementById('mobileNavClose');
const mobileLinks   = document.querySelectorAll('.mobile-nav-link');

function openMobileNav() {
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMobileNav);
mobileNavClose.addEventListener('click', closeMobileNav);
mobileLinks.forEach(link => link.addEventListener('click', closeMobileNav));

// Close on backdrop click
mobileNav.addEventListener('click', (e) => {
  if (e.target === mobileNav) closeMobileNav();
});


/* ════════════════════════════════
   3. SMOOTH SCROLL
   ════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const offset = parseInt(
      getComputedStyle(html).getPropertyValue('--nav-h') || '68'
    );
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ════════════════════════════════
   4. ACTIVE NAV LINK ON SCROLL
   ════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  let current   = '';

  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();


/* ════════════════════════════════
   5. STICKY HEADER SHADOW
   ════════════════════════════════ */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 0 30px rgba(0,229,255,0.06)'
    : 'none';
}, { passive: true });


/* ════════════════════════════════
   6. SCROLL REVEAL
   ════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings inside the same grid
      const siblings = [...entry.target.parentElement.children];
      const idx      = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 80}ms`;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ════════════════════════════════
   7. TYPING EFFECT (HERO TITLE)
   ════════════════════════════════ */
const phrases = [
  'Cybersecurity & Network Professional',
  'Aspiring Security Analyst',
  'Ethical Hacker in Training',
  'Network Topology Designer',
  'Linux Enthusiast',
];

const typedEl = document.getElementById('typedText');

if (typedEl) {
  let phraseIdx  = 0;
  let charIdx    = 0;
  let isDeleting = false;
  let isPaused   = false;

  function type() {
    const current = phrases[phraseIdx];

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 1400);
      return;
    }

    if (!isDeleting) {
      typedEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isPaused   = true;
        isDeleting = true;
        setTimeout(type, 0);
        return;
      }
      setTimeout(type, 65);
    } else {
      typedEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 35);
    }
  }

  setTimeout(type, 800);
}


/* Terminal glitch removed — clean professional hero */


/* ════════════════════════════════
   9. CURSOR TRAIL (NEON DOT)
   ════════════════════════════════ */
(function initCursorTrail() {
  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  const TRAIL_COUNT = 8;
  const dots = [];

  for (let i = 0; i < TRAIL_COUNT; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: ${6 - i * 0.5}px;
      height: ${6 - i * 0.5}px;
      border-radius: 50%;
      background: var(--accent);
      pointer-events: none;
      z-index: 9999;
      opacity: ${(TRAIL_COUNT - i) / TRAIL_COUNT * 0.6};
      transform: translate(-50%, -50%);
      transition: opacity 0.2s;
      will-change: transform;
    `;
    document.body.appendChild(dot);
    dots.push({ el: dot, x: 0, y: 0 });
  }

  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateTrail() {
    let x = mouseX, y = mouseY;
    dots.forEach((dot, i) => {
      dot.el.style.left = x + 'px';
      dot.el.style.top  = y + 'px';
      const next = dots[i + 1];
      if (next) {
        x += (next.x - x) * 0.35;
        y += (next.y - y) * 0.35;
      }
      dot.x = x;
      dot.y = y;
    });
    requestAnimationFrame(animateTrail);
  }

  animateTrail();
})();


/* ════════════════════════════════
   10. PROJECT CARD TILT
   ════════════════════════════════ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    const tiltX  = dy * -6;
    const tiltY  = dx *  6;

    card.style.transform    = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    card.style.transition   = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'transform 0.4s ease';
  });
});


/* ════════════════════════════════
   11. MATRIX RAIN (HERO BG CANVAS)
   ════════════════════════════════ */
(function initMatrixRain() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas  = document.createElement('canvas');
  canvas.style.cssText = `
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none;
    z-index: 0;
    opacity: 0.045;
  `;
  hero.prepend(canvas);

  const ctx     = canvas.getContext('2d');
  const FONT_SZ = 13;
  const CHARS   = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';

  let cols, drops;

  function resize() {
    canvas.width  = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
    cols  = Math.floor(canvas.width / FONT_SZ);
    drops = Array(cols).fill(1);
  }

  resize();
  window.addEventListener('resize', resize);

  function draw() {
    // Get accent color from CSS var
    const isDark  = document.documentElement.getAttribute('data-theme') !== 'light';
    const fgColor = isDark ? '#00e5ff' : '#0070f3';

    ctx.fillStyle = isDark ? 'rgba(5,13,24,0.18)' : 'rgba(240,244,248,0.18)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = fgColor;
    ctx.font      = `${FONT_SZ}px "JetBrains Mono", monospace`;

    drops.forEach((y, i) => {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      ctx.fillText(char, i * FONT_SZ, y * FONT_SZ);

      if (y * FONT_SZ > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    });
  }

  const matrixInterval = setInterval(draw, 60);

  // Pause when tab is hidden (performance)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(matrixInterval);
  });
})();


/* ════════════════════════════════
   12. SKILL CHIP RIPPLE
   ════════════════════════════════ */
document.querySelectorAll('.skill-chip, .comp-chip').forEach(chip => {
  chip.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect   = chip.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top:  ${e.clientY - rect.top  - size / 2}px;
      background: var(--accent);
      opacity: 0.3;
      transform: scale(0);
      animation: rippleAnim 0.5s ease-out forwards;
      pointer-events: none;
    `;

    chip.style.position = 'relative';
    chip.style.overflow = 'hidden';
    chip.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Inject ripple keyframes once
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);


/* ════════════════════════════════
   13. CONTACT ITEM COPY ON CLICK
   ════════════════════════════════ */
document.querySelectorAll('.contact-item').forEach(item => {
  const val = item.querySelector('.contact-val');
  if (!val) return;

  // Only attach to email and phone items (not links that navigate)
  const href = item.getAttribute('href') || '';
  if (href.startsWith('mailto:') || href.startsWith('tel:') || !href) {
    item.addEventListener('click', () => {
      const text = val.textContent.trim();
      if (navigator.clipboard && text) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(`Copied: ${text}`);
        }).catch(() => {});
      }
    });
  }
});


/* ════════════════════════════════
   14. TOAST NOTIFICATION
   ════════════════════════════════ */
function showToast(msg) {
  // Remove existing toast
  document.querySelector('.cyber-toast')?.remove();

  const toast = document.createElement('div');
  toast.className = 'cyber-toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--bg-card);
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    padding: 0.7rem 1.5rem;
    border-radius: 8px;
    border: 1px solid var(--border-bright);
    box-shadow: 0 0 30px var(--accent-glow);
    z-index: 9999;
    opacity: 0;
    transition: all 0.3s ease;
    white-space: nowrap;
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity   = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}


/* ════════════════════════════════
   15. SECURE EXTERNAL LINKS
   ════════════════════════════════ */
document.querySelectorAll('a[href^="http"]').forEach(link => {
  link.setAttribute('target', '_blank');
  link.setAttribute('rel',    'noopener noreferrer');
});


/* ════════════════════════════════
   16. CONSOLE EASTER EGG
   ════════════════════════════════ */
console.log(
  '%c[Rehman.sec]_ %cPortfolio Loaded',
  'color:#00e5ff;font-family:monospace;font-size:1.1rem;font-weight:bold;',
  'color:#39ff14;font-family:monospace;font-size:1rem;'
);
console.log(
  '%c$ whoami\n%cAbdul Rehman Ali Sagheer\nCybersecurity Student @ COMSATS\nEthical Hacker in Training 🔐',
  'color:#00e5ff;font-family:monospace;',
  'color:#7a9bbf;font-family:monospace;'
);