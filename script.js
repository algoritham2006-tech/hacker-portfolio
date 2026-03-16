/* ============================
   HACKER PORTFOLIO — script.js
   ============================ */

// ── Boot sequence lines ──────────────────────────────────────────────────────
const BOOT_LINES = [
  'BIOS v2.4.1 initializing...',
  'CPU: GhostCore X9 @ 4.2GHz ✓',
  'RAM: 64GB DDR5 ✓',
  'Loading kernel modules...',
  '[ OK ] Mounted encrypted volume /dev/shadow',
  '[ OK ] Firewall rules applied (2048 rules)',
  '[ OK ] VPN tunnel established → TOR exit node',
  '[ OK ] Anti-forensics daemon started',
  '[ WARN ] Anomalous traffic detected on eth0',
  '[ OK ] Intrusion countermeasures armed',
  'Loading portfolio payload...',
  '████████████████████ 100%',
  'ACCESS GRANTED. Welcome, ghost_hacker.',
];

// ── Matrix Rain ──────────────────────────────────────────────────────────────
function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@!%^&*(){}[]<>/\\|~';
  const FONT_SIZE = 14;
  let cols = Math.floor(canvas.width / FONT_SIZE);
  let drops = Array(cols).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(3, 13, 5, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff41';
    ctx.font = `${FONT_SIZE}px "Share Tech Mono", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      ctx.fillStyle = Math.random() > 0.95 ? '#ffffff' : '#00ff41';
      ctx.fillText(char, i * FONT_SIZE, drops[i] * FONT_SIZE);

      if (drops[i] * FONT_SIZE > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  return setInterval(draw, 40);
}

// ── Boot Screen Animation ────────────────────────────────────────────────────
async function runBootSequence() {
  const bootEl = document.getElementById('boot-screen');
  const textEl = document.getElementById('boot-text');
  const main = document.getElementById('main-content');

  let displayed = '';

  for (const line of BOOT_LINES) {
    await typeText(textEl, displayed, displayed + line + '\n');
    displayed += line + '\n';
    await sleep(Math.random() * 120 + 40);
  }

  await sleep(500);
  bootEl.classList.add('fade-out');

  await sleep(800);
  bootEl.style.display = 'none';
  main.classList.remove('hidden');

  // Trigger post-reveal animations
  animateCounters();
  animateSkillBars();
  revealSections();
}

function typeText(el, current, target) {
  return new Promise(resolve => {
    const newChars = target.slice(current.length);
    let i = 0;
    const interval = setInterval(() => {
      if (i >= newChars.length) {
        clearInterval(interval);
        resolve();
        return;
      }
      el.textContent = current + newChars.slice(0, i + 1);
      i++;
    }, 18);
  });
}

// ── Live Clock ───────────────────────────────────────────────────────────────
function startClock() {
  const el = document.getElementById('sys-time');
  function update() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    el.textContent = `SYS ${hh}:${mm}:${ss}`;
  }
  update();
  setInterval(update, 1000);
}

// ── Counter Animation ─────────────────────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// ── Skill Bars ───────────────────────────────────────────────────────────────
function animateSkillBars() {
  document.querySelectorAll('.sbar-fill').forEach((bar, i) => {
    const width = bar.dataset.w;
    setTimeout(() => {
      bar.style.width = width + '%';
    }, i * 100 + 300);
  });
}

// ── Scroll-triggered Reveals ─────────────────────────────────────────────────
function revealSections() {
  const cards = document.querySelectorAll('.skill-card, .proj-card, .stat-box');

  cards.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          // Re-trigger skill bars if inside view
          el.querySelectorAll('.sbar-fill').forEach(bar => {
            bar.style.width = bar.dataset.w + '%';
          });
        }, idx * 60);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  cards.forEach(el => io.observe(el));
}

// ── Glitch hover effect ──────────────────────────────────────────────────────
function initGlitchHovers() {
  document.querySelectorAll('.glitch').forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.animation = 'none';
      void el.offsetWidth; // reflow
      el.style.animation = '';
    });
  });
}

// ── Send button easter egg ───────────────────────────────────────────────────
function initSendBtn() {
  const btn = document.getElementById('send-btn');
  if (!btn) return;

  const messages = [
    '[ TRANSMITTING... ]',
    '[ ENCRYPTING... ]',
    '[ ROUTING VIA TOR... ]',
    '[ MESSAGE DELIVERED ✓ ]',
  ];

  btn.addEventListener('click', async () => {
    btn.disabled = true;
    for (const msg of messages) {
      btn.querySelector('.btn-text').textContent = msg;
      await sleep(600);
    }
    await sleep(1000);
    btn.querySelector('.btn-text').textContent = '[ TRANSMIT ]';
    btn.disabled = false;
  });
}

// ── Cursor trail ─────────────────────────────────────────────────────────────
function initCursorTrail() {
  const trail = [];
  const NUM = 8;

  for (let i = 0; i < NUM; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed; width:4px; height:4px; border-radius:50%;
      background:#00ff41; pointer-events:none; z-index:9998;
      opacity:${(1 - i / NUM) * 0.5}; transform:translate(-50%,-50%);
      transition: left ${i * 30 + 20}ms ease, top ${i * 30 + 20}ms ease;
    `;
    document.body.appendChild(dot);
    trail.push(dot);
  }

  document.addEventListener('mousemove', e => {
    trail.forEach(dot => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    });
  });
}

// ── Active nav link on scroll ─────────────────────────────────────────────────
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) {
          active.style.color = '#00ff41';
          active.style.textShadow = '0 0 8px #00ff41';
        }
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => io.observe(s));
}

// ── Typing effect in contact terminal ────────────────────────────────────────
function initContactTyping() {
  const target = document.querySelector('.contact-terminal .t-desc');
  if (!target) return;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const text = target.textContent;
      target.textContent = '';
      let i = 0;
      const timer = setInterval(() => {
        target.textContent += text[i++];
        if (i >= text.length) clearInterval(timer);
      }, 22);
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(target);
}

// ── Random glitch flicker ─────────────────────────────────────────────────────
function initRandomGlitch() {
  setInterval(() => {
    const cards = document.querySelectorAll('.proj-name, .skill-name');
    if (!cards.length) return;
    const el = cards[Math.floor(Math.random() * cards.length)];
    el.style.textShadow = '2px 0 #ff2244, -2px 0 #00ffff';
    setTimeout(() => { el.style.textShadow = ''; }, 120);
  }, 2500);
}

// ── Utility ──────────────────────────────────────────────────────────────────
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ── INIT ─────────────────────────────────────────────────────────────────────
(function init() {
  initMatrix();
  startClock();
  runBootSequence();
  initGlitchHovers();
  initSendBtn();
  initCursorTrail();
  initScrollSpy();
  initContactTyping();
  initRandomGlitch();
})();
