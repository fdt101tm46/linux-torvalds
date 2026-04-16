/* ============================================================
   LINUS TORVALDS TRIBUTE — main.js
   ============================================================ */

/* --- Typing Animation ------------------------------------- */
const typingPhrases = [
  'Creator of the Linux Kernel',
  'Father of Open Source',
  'Inventor of Git',
  'Software Freedom Advocate',
  'The Man Who Changed Computing',
];

function initTypingAnimation() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  let phraseIndex = 0;
  let charIndex   = 0;
  let deleting    = false;

  function tick() {
    const phrase = typingPhrases[phraseIndex];

    if (!deleting) {
      el.textContent = phrase.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === phrase.length) {
        paused = true;
        setTimeout(() => { paused = false; deleting = true; tick(); }, 2200);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      }
    }

    const speed = deleting ? 45 : 90;
    setTimeout(tick, speed);
  }

  tick();
}

/* --- Matrix Rain Canvas ----------------------------------- */
function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const ctx  = canvas.getContext('2d');
  const chars = '01アイウエオカキクケコ∑∂∆ΣΔΠΩ#$%'.split('');

  let cols, drops;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols  = Math.floor(canvas.width / 18);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.055)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff41';
    ctx.font      = '13px Courier New';

    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 18, y * 18);
      if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 55);
}

/* --- Scroll Reveal ---------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.stat-card, .ach-card, .blog-card, .timeline-item, .quote-block, .terminal'
  );

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity  = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .55s ease, transform .55s ease';
    obs.observe(el);
  });
}

/* --- Skill Bar Animate ------------------------------------ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width || '0%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => obs.observe(b));
}

/* --- Active Nav Link -------------------------------------- */
function setActiveNav() {
  const path = window.location.pathname.replace(/\\/g, '/');
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    // Normalise
    const normalHref = href.replace(/\\/g, '/').replace(/^\.\//, '');
    const page = path.split('/').pop() || 'index.html';
    if (
      (page === 'index.html' && (href === 'index.html' || href === './' || href === '../index.html')) ||
      href.endsWith(page)
    ) {
      a.classList.add('active');
    }
  });
}

/* --- Quote Generator --------------------------------- */
function initQuoteGenerator() {
  const quotes = [
    { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
    { text: 'Linux is only free if your time has no value.', author: 'Jamie Zawinski' },
    { text: 'I do not fear computers. I fear the lack of them.', author: 'Isaac Asimov' },
    { text: 'In open source, we feel strongly that to really do something well, you have to get right down in the sewer and build bit by bit.', author: 'Linus Torvalds' },
    { text: 'Perfection is the enemy of good. If you wait for perfection, you\'ll never ship.', author: 'Mark Shuttleworth' },
    { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay' },
    { text: 'Make it work, make it right, make it fast—in that order.', author: 'Kent Beck' },
    { text: 'Any intelligent fool can make things bigger and more complex. It takes a touch of genius to move in the opposite direction.', author: 'Albert Einstein' },
  ];

  const textEl = document.getElementById('quote-gen-text');
  const citeEl = document.getElementById('quote-gen-cite');
  const btnEl = document.getElementById('quote-gen-btn');

  if (!textEl || !citeEl || !btnEl) return;

  function displayQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    textEl.classList.add('quote-fading');
    citeEl.classList.add('quote-fading');

    setTimeout(() => {
      textEl.textContent = quote.text;
      citeEl.textContent = `— ${quote.author}`;
      textEl.classList.remove('quote-fading');
      citeEl.classList.remove('quote-fading');
    }, 280);
  }

  displayQuote();
  btnEl.addEventListener('click', displayQuote);
}

/* --- Navbar alignment fix ----------------------------- */
function fixNavbarAlignment() {
  // Logo is now a link to index.html - no click handler needed
}

/* --- Stat Counter Animation ------------------------------- */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur    = 1800;
      const start  = performance.now();

      function update(now) {
        const pct = Math.min((now - start) / dur, 1);
        const val = pct === 1 ? target : target * (1 - Math.pow(1 - pct, 3));
        el.textContent = (Number.isInteger(target)
          ? Math.round(val).toLocaleString()
          : val.toFixed(1)) + suffix;
        if (pct < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
}

/* --- GRUB Bootloader Screen ------------------------------- */
let bootSequenceActive = false;

function initGrubScreen() {
  const grubScreen = document.getElementById('grub-screen');
  if (!grubScreen) return;

  // Check if boot already played in this session
  const bootPlayed = sessionStorage.getItem('grubBootShown');

  if (bootPlayed) {
    // Skip boot on subsequent page loads
    grubScreen.hidden = true;
    return;
  }

  // First load - show GRUB countdown
  sessionStorage.setItem('grubBootShown', 'true');

  if (bootSequenceActive) return;
  bootSequenceActive = true;

  grubScreen.hidden = false;
  grubScreen.classList.remove('fade-out');

  let countdown = 5;
  const countdownEl = grubScreen.querySelector('.grub-countdown-num');

  if (!countdownEl) {
    grubScreen.hidden = true;
    bootSequenceActive = false;
    return;
  }

  countdownEl.textContent = countdown;

  const timer = setInterval(() => {
    countdown--;
    countdownEl.textContent = countdown;

    if (countdown <= 0) {
      clearInterval(timer);
      grubScreen.classList.add('fade-out');
      setTimeout(() => {
        grubScreen.hidden = true;
        bootSequenceActive = false;
      }, 800);
    }
  }, 1000);
}

/* --- Login Screen ------------------------------------------ */
function initLoginScreen() {
  const loginScreen = document.getElementById('login-screen');
  if (!loginScreen) return;

  loginScreen.hidden = false;
  const usernameField = document.getElementById('login-username-field');
  const passwordField = document.getElementById('login-password-field');
  const welcomeMsg = document.getElementById('login-welcome-msg');

  let usernameIndex = 0;
  const username = 'visitor';
  const password = '••••••••••';

  function typeUsername() {
    if (usernameIndex < username.length) {
      usernameField.value = username.slice(0, usernameIndex + 1);
      usernameIndex++;
      setTimeout(typeUsername, 80);
    } else {
      setTimeout(typePassword, 400);
    }
  }

  let passwordIndex = 0;
  function typePassword() {
    if (passwordIndex < password.length) {
      passwordField.value = password.slice(0, passwordIndex + 1);
      passwordIndex++;
      setTimeout(typePassword, 100);
    } else {
      setTimeout(showWelcome, 600);
    }
  }

  function showWelcome() {
    welcomeMsg.style.display = 'block';
    welcomeMsg.textContent = `Welcome, visitor. Linux kernel v6.5.0 loaded.`;
    setTimeout(revealHomepage, 2000);
  }

  function revealHomepage() {
    loginScreen.classList.add('boot-fade-out');
    setTimeout(() => {
      loginScreen.hidden = true;
      document.body.classList.add('has-sysinfo-bar');
      document.getElementById('system-info-bar').hidden = false;
    }, 800);
  }

  typeUsername();
}

/* --- System Info Bar -------------------------------------- */
function initSystemInfoBar() {
  const sysBar = document.getElementById('system-info-bar');
  if (!sysBar) return;

  let bootTime = performance.now();
  let cpuLoad = 15;
  let ramUsage = 42;

  setInterval(() => {
    // Uptime counter
    const uptime = Math.floor((performance.now() - bootTime) / 1000);
    const hours = Math.floor(uptime / 3600);
    const mins = Math.floor((uptime % 3600) / 60);
    const secs = uptime % 60;
    document.getElementById('sysinfo-uptime').textContent =
      `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    // CPU simulation (random fluctuation)
    cpuLoad += (Math.random() - 0.5) * 5;
    cpuLoad = Math.max(5, Math.min(85, cpuLoad));
    document.getElementById('sysinfo-cpu').textContent = Math.round(cpuLoad) + '%';
    document.getElementById('sysinfo-cpu-bar').style.width = cpuLoad + '%';

    // RAM simulation
    ramUsage += (Math.random() - 0.5) * 3;
    ramUsage = Math.max(30, Math.min(75, ramUsage));
    document.getElementById('sysinfo-ram').textContent = Math.round(ramUsage) + '%';
    document.getElementById('sysinfo-ram-bar').style.width = ramUsage + '%';
  }, 1000);
}

/* --- Notification System ---------------------------------- */
function initNotificationSystem() {
  const notifMessages = [
    '[dmesg] Kernel module loaded: linux_tribute.ko',
    '✓ Git commit: 000abcd - "Update tribute website"',
    'System: Cache cleared. Free memory: 4.2GB',
    '⚠ Swap usage: 256MB/2GB',
    'Network: Connected to kernel.org [100mbps]',
    'Build: Compilation finished. 0 errors, 0 warnings',
    'Update: All packages up to date (Linux 6.5.0)',
    'Backup: System snapshot created @/var/backups/',
    '[systemd] Started Linux Torvalds Tribute Service',
    'Security: SELinux policy enforced',
  ];

  const container = document.getElementById('notifications-container');

  function showNotification() {
    const msg = notifMessages[Math.floor(Math.random() * notifMessages.length)];
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.innerHTML = `<span class="notification-icon">$</span> ${msg}`;

    container.appendChild(notif);

    setTimeout(() => {
      notif.classList.add('dismissing');
      setTimeout(() => notif.remove(), 300);
    }, 4000);
  }

  setInterval(() => {
    if (Math.random() > 0.3) showNotification();
  }, 35000);
}

/* --- Desktop Mode ------------------------------------------ */
let desktopModeActive = false;

function initDesktopMode() {
  // Add desktop toggle to navbar
  const navEgg = document.querySelector('.nav-egg-hint');
  if (navEgg) {
    navEgg.addEventListener('click', toggleDesktopMode);
    navEgg.title = 'Click for desktop mode';
    navEgg.style.cursor = 'pointer';
  }

  // Populate desktop icons
  const desktopIcons = document.getElementById('desktop-icons');
  const icons = [
    { name: 'Home', emoji: '🏠' },
    { name: 'About Linus', emoji: '👤' },
    { name: 'Achievements', emoji: '🏆' },
    { name: 'Blog', emoji: '📝' },
    { name: 'Terminal', emoji: '⌨️' },
    { name: 'Settings', emoji: '⚙️' }
  ];

  icons.forEach(icon => {
    const el = document.createElement('div');
    el.className = 'desktop-icon';
    el.innerHTML = `
      <div class="desktop-icon-img">${icon.emoji}</div>
      <div class="desktop-icon-name">${icon.name}</div>
    `;
    el.addEventListener('click', () => handleDesktopIconClick(icon.name));
    desktopIcons.appendChild(el);
  });

  // Update taskbar time
  setInterval(() => {
    const now = new Date();
    document.getElementById('taskbar-time').textContent =
      `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }, 1000);
}

function toggleDesktopMode() {
  const desktop = document.getElementById('desktop-overlay');
  if (!desktop) return;

  desktopModeActive = !desktopModeActive;
  if (desktopModeActive) {
    desktop.classList.add('active');
  } else {
    desktop.classList.remove('active');
  }
}

function handleDesktopIconClick(name) {
  switch (name) {
    case 'Home': window.location.href = 'index.html'; break;
    case 'About Linus': window.location.href = 'about.html'; break;
    case 'Achievements': window.location.href = 'achievements.html'; break;
    case 'Blog': window.location.href = 'blog/index.html'; break;
    case 'Terminal': {
      const termModal = document.getElementById('term-modal');
      if (termModal) {
        termModal.hidden = false;
        document.getElementById('term-input-field').focus();
      }
      break;
    }
    case 'Settings': {
      const msg = 'Settings Panel\n\n- Theme: Dark (Linux)\n- Notifications: Enabled\n- Desktop Mode: Enabled\n- Screensaver: 45sec idle';
      alert(msg);
      break;
    }
  }
}

/* --- File Explorer Sidebar -------------------------------- */
function initFileExplorer() {
  const feTree = document.getElementById('fe-tree');
  const feToggleTrigger = document.querySelector('.nav-egg-hint');

  const fileSystem = {
    name: '/',
    type: 'folder',
    children: [
      {
        name: 'home',
        type: 'folder',
        children: [
          { name: 'linus', type: 'folder', children: [
            { name: 'autobiography.txt', type: 'file', content: 'Born in Helsinki, Finland on December 28, 1969. Computer science student at the University of Helsinki...' },
            { name: 'linux_philosophy.txt', type: 'file', content: 'Talk is cheap. Show me the code.\n\nLinux is not about perfection, it\'s about pragmatism and merit-based collaboration...' }
          ]}
        ]
      },
      {
        name: 'var',
        type: 'folder',
        children: [
          { name: 'log', type: 'folder', children: [
            { name: 'kernel.log', type: 'file', content: '[kernel] Linux kernel v6.5.0 booted successfully\n[kernel] All 4300+ contributors acknowledged' }
          ]}
        ]
      },
      {
        name: 'usr',
        type: 'folder',
        children: [
          { name: 'bin', type: 'folder', children: [
            { name: 'linus', type: 'file', content: 'executable binary: linus torvalds tribute' }
          ]}
        ]
      }
    ]
  };

  function renderTree(items, parent) {
    items.forEach((item, idx) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'fe-item' + (item.type === 'folder' ? ' folder' : '');

      let toggle = '';
      let icon = item.type === 'folder' ? '📁' : '📄';

      if (item.type === 'folder') {
        toggle = `<span class="fe-toggle">▶</span>`;
      } else {
        toggle = `<span class="fe-toggle"></span>`;
      }

      itemEl.innerHTML = `${toggle}<span class="fe-icon">${icon}</span><span>${item.name}</span>`;

      if (item.type === 'folder' && item.children) {
        const childrenEl = document.createElement('div');
        childrenEl.className = 'fe-children';

        itemEl.addEventListener('click', (e) => {
          e.stopPropagation();
          itemEl.classList.toggle('expanded');
          childrenEl.classList.toggle('expanded');
        });

        renderTree(item.children, childrenEl);
        itemEl.appendChild(childrenEl);
      } else if (item.type === 'file') {
        itemEl.addEventListener('click', () => showFileModal(item.name, item.content));
      }

      parent.appendChild(itemEl);
    });
  }

  renderTree(fileSystem.children, feTree);

  // Toggle sidebar with keyboard shortcut (Ctrl+Shift+F)
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyF') {
      e.preventDefault();
      document.getElementById('file-explorer-sidebar').classList.toggle('active');
    }
  });
}

function showFileModal(filename, content) {
  const modal = document.getElementById('file-modal');
  document.getElementById('file-modal-title').textContent = filename;
  document.getElementById('file-modal-body').textContent = content;
  modal.classList.add('active');

  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
  });
}

/* --- Screensaver ------------------------------------------ */
function initScreensaver() {
  const overlay = document.getElementById('screensaver-overlay');
  const canvas = document.getElementById('screensaver-canvas');
  if (!overlay || !canvas) return;

  let idleTimer = null;
  let idleTime = 0;
  const IDLE_TIMEOUT = 45000; // 45 seconds

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    idleTime = 0;
    if (overlay.classList.contains('active')) {
      overlay.classList.remove('active');
    }
  }

  function startIdleTimer() {
    idleTimer = setTimeout(() => {
      overlay.classList.add('active');
      startMatrixRain();
    }, IDLE_TIMEOUT);
  }

  // Reset on user activity
  document.addEventListener('mousemove', () => {
    resetIdleTimer();
    if (!idleTimer) startIdleTimer();
  });

  document.addEventListener('keydown', () => {
    resetIdleTimer();
    if (!idleTimer) startIdleTimer();
  });

  canvas.addEventListener('click', resetIdleTimer);

  startIdleTimer();

  // Matrix rain animation
  function startMatrixRain() {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01アイウエオカキクケコ∑∂∆ΣΔΠΩ#$%'.split('');
    const cols = Math.floor(canvas.width / 18);
    let drops = Array(cols).fill(1);

    function draw() {
      ctx.fillStyle = 'rgba(0,0,0,0.055)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41';
      ctx.font = '13px Courier New';

      drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * 18, y * 18);
        if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });

      if (overlay.classList.contains('active')) {
        requestAnimationFrame(draw);
      }
    }

    draw();

    // Update clock
    setInterval(() => {
      const now = new Date();
      document.getElementById('screensaver-clock').textContent =
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    }, 1000);
  }

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

/* --- Expanded Terminal Commands (legacy stub) --------------- */
window.terminalCommands = {};
function expandTerminalCommands() {
  // Commands now handled inside initTerminalEnhanced()
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* --- Linus ASCII Portrait ----------------------------------- */
function drawLinusPortrait() {
  const portrait = document.getElementById('linus-portrait');
  if (!portrait) return;

  const ascii = `
     · · · · ·
    · : : : : ·
   · : : * : : ·
   · · : · O · : · ·
   · · : · O · : · ·
    · · : · : · ·
     · · : · ·
    · : · · · · · : ·
   · : · · · · · · : ·
   · : · · · · · · : ·
    · : · · · · · : ·
     · · : · : · ·
    · : · · · · · : ·
   · : : : · · : : : ·
    · : · · · · · : ·
     · · · · · · ·`;

  portrait.textContent = ascii;
}

/* --- Enhanced Terminal ------------------------------------ */
function initTerminalEnhanced() {
  const inputField = document.getElementById('term-input-field');
  const outputDiv  = document.getElementById('term-modal-output');
  const termModal  = document.getElementById('term-modal');
  if (!inputField || !termModal) return;

  let cmdHistory   = [];
  let historyIndex = -1;
  let isTyping     = false;
  let firstOpen    = true;
  let sysMsgTimeout = null;
  let isMaximized  = false;

  /* ---- Web Audio key-click -------------------------------- */
  let _audioCtx = null;
  function playKeyClick() {
    try {
      if (!_audioCtx) _audioCtx = new (window.AudioContext || window['webkitAudioContext'])();
      const ctx = _audioCtx;
      const len = Math.floor(ctx.sampleRate * 0.022);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d   = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 9) * 0.25;
      }
      const src  = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.value = 0.18;
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch (e) {}
  }

  /* ---- Helpers -------------------------------------------- */
  function getUptimeStr() {
    const s = Math.floor(performance.now() / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${h}h ${String(m).padStart(2,'0')}m`;
  }

  function appendEl(tag, cls, text, parent) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text !== undefined) el.textContent = text;
    (parent || outputDiv).appendChild(el);
    outputDiv.scrollTop = outputDiv.scrollHeight;
    return el;
  }

  async function printLines(lines, cls, delayMs) {
    isTyping = true;
    for (let i = 0; i < lines.length; i++) {
      await new Promise(r => setTimeout(r, i * (delayMs || 32)));
      appendEl('div', cls || 'term-hist-out', lines[i]);
    }
    await new Promise(r => setTimeout(r, (lines.length * (delayMs || 32)) + 30));
    isTyping = false;
    inputField.focus();
  }

  /* ---- System background messages ------------------------- */
  const sysMsgs = [
    '[kernel] process 1337 completed successfully',
    '[network] packet received from torvalds.fi',
    '[git] remote: counting objects... done',
    '[system] coffee levels: critically low',
    '[kernel] IRQ 14: no handler -- dropping',
    '[systemd] Started kernel tribute service',
    '[dmesg] EXT4-fs: mounted filesystem on sda1',
    '[network] SSH connection from helsinki.fi established',
    '[git] Pushed 42 commits to origin/main',
    '[kernel] oom-killer: process "windows.exe" terminated',
    '[cron] backup completed: 0 errors, 0 warnings',
    '[system] uptime: 30 years and still going',
  ];

  function scheduleNextSysMsg() {
    if (termModal.hidden) return;
    const delay = 15000 + Math.random() * 5000;
    sysMsgTimeout = setTimeout(() => {
      if (!termModal.hidden) {
        const msg = sysMsgs[Math.floor(Math.random() * sysMsgs.length)];
        appendEl('div', 'term-system-msg', msg);
      }
      scheduleNextSysMsg();
    }, delay);
  }

  /* ---- Welcome banner ------------------------------------- */
  async function showWelcome() {
    const lines = [
      'Linux Torvalds Tribute OS v6.8.0 LTS',
      'Built with open source and admiration.',
      "Type 'help' to see available commands.",
      '----------------------------------------',
    ];
    const classes = ['term-welcome-title','term-welcome-sub','term-welcome-sub','term-welcome-sub'];
    isTyping = true;
    for (let i = 0; i < lines.length; i++) {
      await new Promise(r => setTimeout(r, i * 55));
      appendEl('div', classes[i], lines[i]);
    }
    isTyping = false;
    inputField.focus();
  }

  /* ---- Glitch effect for sudo rm -rf / ------------------- */
  function triggerGlitch() {
    let n = 0;
    const id = setInterval(() => {
      document.body.style.filter = n % 2 === 0 ? 'invert(1) hue-rotate(160deg)' : '';
      if (++n > 7) { clearInterval(id); document.body.style.filter = ''; }
    }, 85);
  }

  /* ---- Tab autocomplete ----------------------------------- */
  const allCmds = [
    'help','about','ls','cat','git','man','uname','whoami',
    'history','neofetch','easter','sudo','clear','exit',
    'pwd','hostname','date','tux','explain','code',
  ];

  function handleTab(e) {
    e.preventDefault();
    const val   = inputField.value;
    const parts = val.trim().split(/\s+/);
    if (parts.length !== 1 || !parts[0]) return;
    const partial  = parts[0];
    const matches  = allCmds.filter(c => c.startsWith(partial));
    if (matches.length === 1) {
      inputField.value = matches[0] + ' ';
    } else if (matches.length > 1) {
      appendEl('div', 'term-hist-out term-autocomplete', matches.join('   '));
    }
  }

  /* ---- Command definitions -------------------------------- */
  const codeSamples = {
    fork:   ['int fork(void) {','  /* Create a new process */','  struct task_struct *p;','  p = copy_process(SIGCHLD, 0);','  if (IS_ERR(p)) return PTR_ERR(p);','  return p->pid;','}'],
    malloc: ['void *malloc(size_t size) {','  /* Allocate memory from heap */','  struct block *b;','  b = find_free_block(size);','  if (!b) b = request_space(size);','  return b->data;','}'],
    grep:   ['int grep(const char *pat, FILE *f) {','  /* Search for pattern in file */','  while (fgets(line, 1024, f)) {','    if (regexec(&re, line, 0, NULL, 0)==0)','      printf("%s\\n", line);','  }','  return 0;','}'],
    kernel: ['asmlinkage long sys_exit(int code) {','  /* Exit the current process */','  do_exit(code << 8);','  return 0;','}'],
  };

  function resolveCommand(cmd, args) {
    switch (cmd) {
      case 'help': return [
        'Available commands:',
        '─────────────────────────────────────',
        '  about        Learn about Linus Torvalds',
        '  ls           List files and directories',
        '  cat [file]   Read a file',
        '  git log      View commit history',
        '  sudo [cmd]   Try to be root (good luck)',
        '  man linus    Read the manual',
        '  uname -a     System information',
        '  whoami       Current user info',
        '  history      Command history',
        '  neofetch     System info with ASCII art',
        '  easter       ???',
        '  clear        Clear terminal',
        '  exit         Close terminal',
        '─────────────────────────────────────',
      ];

      case 'whoami': return [
        'visitor@linus-tribute',
        'Role: Curious Human',
        'Access Level: Guest',
        'Sudo privileges: No',
        'Respect for Linus: Maximum',
      ];

      case 'ls': return [
        'drwxr-xr-x  projects/',
        'drwxr-xr-x  achievements/',
        'drwxr-xr-x  blog/',
        '-rw-r--r--  README.md',
        '-rw-r--r--  linus.txt',
        '-rw-r--r--  .bashrc',
        '-rw-r--r--  kernel_rant.txt',
      ];

      case 'cat': {
        if (!args.length) return ['cat: missing file operand'];
        switch (args[0]) {
          case 'README.md': return [
            '# Linus Torvalds',
            'Creator of Linux and Git.',
            'Born: December 28, 1969 — Helsinki, Finland',
            'Current Role: Linux Kernel Lead Developer',
            'Philosophy: "Talk is cheap. Show me the code."',
            'Fun fact: Named Linux after himself (modestly).',
          ];
          case 'linus.txt': return [
            'Linus Benedict Torvalds started coding at age 10.',
            'He created Linux as a hobby project in 1991.',
            'His first Usenet post called it "just a hobby,',
            'won\'t be big and professional like GNU."',
            'It now powers 96% of the world\'s servers.',
            'Not bad for a hobby project.',
          ];
          case 'kernel_rant.txt': return [
            '[ACCESS DENIED]',
            'This file contains Linus\'s famous mailing list',
            'rants. Too spicy for public viewing.',
            'Error code: TOO_MANY_OPINIONS',
            'Try: sudo cat kernel_rant.txt',
          ];
          case '.bashrc': return [
            'alias windows="echo \'lol no\'"',
            'alias ls="ls --color=auto"',
            'alias please="sudo"',
            'alias yolo="rm -rf /"',
            'export EDITOR=vim',
            'export PHILOSOPHY="open source everything"',
            'export MOOD="perpetually debugging"',
          ];
          default: return [`cat: ${args[0]}: No such file or directory`];
        }
      }

      case 'git': {
        if (!args.length) return ['usage: git [--version] [--help] <command>'];
        if (args[0] === 'log' && args[1] === '--oneline') return [
          'f291bc0 Fixed everything, again',
          'a3f92b1 Rewrote scheduler for fun',
          '8cd1e4a Created Git because SVN was painful',
          '3b7f921 Released Linux v1.0',
          '2a1c834 First commit — "just a hobby project"',
          '1991001 Initial commit — Hello World (kernel edition)',
        ];
        if (args[0] === 'log') return [
          '* f291bc0 (HEAD) Fixed everything, again',
          '* a3f92b1 Rewrote scheduler for fun',
          '* 8cd1e4a Created Git because SVN was painful',
          '* 3b7f921 Released Linux v1.0',
          '* 2a1c834 First commit — "just a hobby project"',
          '* 1991001 Initial commit — Hello World (kernel edition)',
        ];
        if (args[0] === 'status') return [
          'On branch main',
          "Your branch is up to date with 'origin/main'.",
          'nothing to commit, working tree clean',
        ];
        return [`git: '${args.join(' ')}' is not a git command`];
      }

      case 'man':
        if (!args.length) return ['What manual page do you want?'];
        if (args[0] === 'linus') return [
          'LINUS(1)              User Commands             LINUS(1)',
          '',
          'NAME',
          '    linus - legendary software engineer and kernel hacker',
          '',
          'SYNOPSIS',
          '    linus [--create-os] [--invent-vcs] [--change-world]',
          '',
          'DESCRIPTION',
          '    Linus Torvalds is a Finnish-American software engineer',
          '    best known for creating the Linux kernel in 1991 and',
          '    Git in 2005. Known for blunt communication style and',
          '    exceptional engineering instincts.',
          '',
          'OPTIONS',
          '    --create-os       Create a free operating system kernel',
          '    --invent-vcs      Invent a version control system',
          '    --be-blunt        Communicate with zero sugar-coating',
          '    --no-windows      Refuse to use proprietary software',
          '',
          'EXIT STATUS',
          '    Always 0. Linus never fails.',
          '',
          'SEE ALSO',
          '    git(1), linux(1), opensource(7)',
        ];
        return [`No manual entry for ${args[0]}`];

      case 'uname':
        if (args[0] === '-a') return [
          'Linux linus-tribute 6.8.0-linus #1 SMP PREEMPT_DYNAMIC',
          'Fri Apr 5 00:00:00 UTC 1991',
          'x86_64 GNU/Linux',
          'Powered by open source and stubbornness.',
        ];
        return ['Linux'];

      case 'sudo': {
        const full = args.join(' ');
        if (!args.length) return ['usage: sudo [-V] [-h] [-l] [-v] [-k] <command>'];
        if (full === 'apt install respect') return [
          'Reading package lists... Done',
          'Building dependency tree... Done',
          'The following packages will be installed: respect',
          'Linus Torvalds already installed (version ∞).',
          'respect is already at maximum level.',
        ];
        if (args[0] === 'rm' && args[1] === '-rf' && args[2] === '/') {
          setTimeout(triggerGlitch, 1200);
          return [
            'Are you absolutely sure? [y/N]: y',
            'Initiating dramatic destruction sequence...',
            '[kernel] WARNING: filesystem corruption imminent',
            '[kernel] just kidding. nice try.',
          ];
        }
        if (args[0] === 'cat' && args[1] === 'kernel_rant.txt') return [
          '[sudo] password for visitor: ••••••••',
          'ACCESS GRANTED (just this once)',
          '---',
          '"The whole point of open source is that you can look at the code."',
          '"If you need more than 3 levels of indentation, you\'re screwed anyway."',
          '"C++ is a horrible language... C is not perfect, but it\'s close."',
          '— Linus Torvalds, Linux Kernel Mailing List',
        ];
        return [
          '[sudo] password for visitor: ••••••••',
          'Sorry, visitor is not in the sudoers file.',
          'This incident will be reported to Linus.',
        ];
      }

      case 'neofetch': return [
        '       .--.',
        '      |o_o |     visitor@linus-tribute',
        '      |:_/ |     ─────────────────────────',
        '     //   \\ \\    OS: Linus Tribute OS 6.8.0 LTS',
        '    (|     | )   Host: linus-tribute-pc',
        '   /\'\\_   _/`\\   Kernel: 6.8.0-linus',
        '   \\___)=(___/   Uptime: ' + getUptimeStr(),
        '                 Shell: bash 5.2.0',
        '                 Theme: Terminal Green',
        '                 Icons: Tux',
        '                 CPU: Open Source Processor',
        '                 Memory: Powered by passion',
        '                 Commits: 1,337,420 and counting',
      ];

      case 'easter': return [
        'Searching for easter eggs...',
        '[████████████████████] 100%',
        'Found: 3 easter eggs hidden on this site',
        'Hint 1: Try the Konami code ↑↑↓↓←→←→BA',
        'Hint 2: Let the page sit idle for 45 seconds',
        'Hint 3: Click on Tux in the corner',
        'Good luck. Linus is watching.',
      ];

      case 'history':
        return cmdHistory.length
          ? cmdHistory.map((c, i) => `  ${i + 1}  ${c}`)
          : ['  (no commands yet)'];

      case 'about':
        setTimeout(() => { window.location.href = 'about.html'; }, 700);
        return ['Navigating to about page...', '> cd /home/linus/about && ./load.sh'];

      case 'tux': return [
        '    \\___/',
        '    (o o)',
        '    ( = )',
        '    (   )',
        '    (  ))',
        '🐧 Tux says: "Talk is cheap. Show me the code!"',
      ];

      case 'explain': return [
        'Linux Kernel Architecture:',
        '• fork()  — Creates new processes via copy-on-write',
        '• malloc() — Heap memory allocation via buddy system',
        '• grep()  — Pattern matching using regex engine',
        '• exit()  — Process termination & resource cleanup',
      ];

      case 'code':
        if (args[0] && codeSamples[args[0]]) return codeSamples[args[0]];
        return ['Available: fork, malloc, grep, kernel', 'Usage: code <name>'];

      case 'pwd':      return ['/home/visitor'];
      case 'hostname': return ['linus-tribute'];
      case 'date':     return [new Date().toString()];

      case 'clear':
        outputDiv.innerHTML = '';
        return [];

      case 'exit':
        setTimeout(() => { termModal.hidden = true; }, 250);
        return ['logout'];

      default:
        return [`${cmd}: command not found`];
    }
  }

  /* ---- Process a command ---------------------------------- */
  async function processCommand(rawCmd) {
    const parts   = rawCmd.trim().split(/\s+/);
    const cmd     = parts[0].toLowerCase();
    const args    = parts.slice(1);

    cmdHistory.push(rawCmd);
    historyIndex = -1;

    // Echo the command
    const row = document.createElement('div');
    row.className = 'term-hist-row';
    row.innerHTML = `<span class="term-hist-prompt">visitor@linus-tribute:~$</span><span class="term-hist-cmd"> ${escapeHtml(rawCmd)}</span>`;
    outputDiv.appendChild(row);
    outputDiv.scrollTop = outputDiv.scrollHeight;

    const lines = resolveCommand(cmd, args);
    if (lines.length > 0) await printLines(lines);
  }

  /* ---- Window control buttons ----------------------------- */
  const closeBtn = document.getElementById('term-btn-close');
  const maxBtn   = document.getElementById('term-btn-max');
  const minBtn   = document.getElementById('term-btn-min');
  const box      = termModal.querySelector('.term-modal-box');

  if (closeBtn) closeBtn.addEventListener('click', () => { termModal.hidden = true; });
  if (maxBtn) maxBtn.addEventListener('click', () => {
    isMaximized = !isMaximized;
    box.classList.toggle('maximized', isMaximized);
    maxBtn.textContent = isMaximized ? '❐' : '□';
  });
  if (minBtn) minBtn.addEventListener('click', () => box.classList.toggle('minimized'));

  /* ---- Input events --------------------------------------- */
  inputField.addEventListener('keydown', async (e) => {
    if (e.key === 'Tab') { handleTab(e); return; }

    if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = inputField.value.trim();
      if (!cmd || isTyping) return;
      inputField.value = '';
      await processCommand(cmd);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < cmdHistory.length - 1) {
        historyIndex++;
        inputField.value = cmdHistory[cmdHistory.length - 1 - historyIndex];
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        inputField.value = cmdHistory[cmdHistory.length - 1 - historyIndex];
      } else if (historyIndex === 0) {
        historyIndex = -1;
        inputField.value = '';
      }
      return;
    }

    // Key click sound for printable keys + backspace
    if (e.key.length === 1 || e.key === 'Backspace') playKeyClick();
  });

  /* ---- Backtick toggle ------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key !== '`') return;
    e.preventDefault();
    termModal.hidden = !termModal.hidden;

    if (!termModal.hidden) {
      setTimeout(() => inputField.focus(), 80);
      if (firstOpen) {
        firstOpen = false;
        setTimeout(() => showWelcome(), 150);
      }
      scheduleNextSysMsg();
    } else {
      clearTimeout(sysMsgTimeout);
      sysMsgTimeout = null;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  drawLinusPortrait();
  initGrubScreen();
  initQuoteGenerator();
  fixNavbarAlignment();
  initTypingAnimation();
  initMatrix();
  initScrollReveal();
  initSkillBars();
  setActiveNav();
  animateCounters();
  initSystemInfoBar();
  initNotificationSystem();
  initDesktopMode();
  initFileExplorer();
  initScreensaver();
  expandTerminalCommands();
  initTerminalEnhanced();
});
