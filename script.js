/* Concept C Workstation - Fast & Interactive */

// Clocks (Europe/Belgrade)
const clockEls = [document.getElementById('nav-clock'), document.getElementById('mobile-clock')].filter(Boolean);
const timeFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Belgrade',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
});

function updateClocks() {
    const str = timeFmt.format(new Date());
    clockEls.forEach(el => (el.textContent = str));
}
updateClocks();
setInterval(updateClocks, 1000);

// Mobile sidebar drawer
const menuBtn = document.getElementById('menu-icon');
const sidebar = document.getElementById('sidebar');

if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    sidebar.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => sidebar.classList.remove('open'));
    });
}

// Active section highlight in sidebar
const navItems = Array.from(document.querySelectorAll('.nav-item'));
const sections = navItems
    .map(item => document.getElementById(item.dataset.section))
    .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
    const secObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navItems.forEach(n => n.classList.toggle('active', n.dataset.section === id));
            }
        });
    }, { rootMargin: '-25% 0px -55% 0px' });

    sections.forEach(sec => secObserver.observe(sec));
}

// Ambient Purple/Cyan Matrix Rain with toggle & auto-pause
const canvas = document.getElementById('matrix');
const matrixToggle = document.getElementById('matrix-toggle');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let matrixEnabled = !prefersReducedMotion;

if (canvas) {
    const ctx = canvas.getContext('2d');
    const letters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
    const fontSize = 15;
    let drops = [];
    let rafId = null;
    let lastTime = 0;

    function resizeMatrix() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const cols = Math.floor(canvas.width / fontSize);
        drops = Array(cols).fill(1);
    }

    resizeMatrix();

    function drawMatrix(ts) {
        if (!matrixEnabled || document.hidden) {
            rafId = null;
            return;
        }
        if (ts - lastTime >= 90) {
            lastTime = ts;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                ctx.fillStyle = i % 5 === 0 ? 'rgba(255, 255, 255, 0.5)' : 'rgba(161, 161, 170, 0.42)';
                const ch = letters[(Math.random() * letters.length) | 0];
                ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        }
        rafId = requestAnimationFrame(drawMatrix);
    }

    if (matrixEnabled) {
        rafId = requestAnimationFrame(drawMatrix);
    } else {
        canvas.classList.add('hidden-fx');
        if (matrixToggle) {
            matrixToggle.textContent = 'OFF';
            matrixToggle.classList.remove('active');
        }
    }

    if (matrixToggle) {
        matrixToggle.addEventListener('click', () => {
            matrixEnabled = !matrixEnabled;
            matrixToggle.textContent = matrixEnabled ? 'ON' : 'OFF';
            matrixToggle.classList.toggle('active', matrixEnabled);
            canvas.classList.toggle('hidden-fx', !matrixEnabled);
            if (matrixEnabled && !rafId) {
                rafId = requestAnimationFrame(drawMatrix);
            }
        });
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && matrixEnabled && !rafId) {
            rafId = requestAnimationFrame(drawMatrix);
        }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeMatrix, 250);
    }, { passive: true });
}

// Lazy-load TryHackMe badge
const thmFrame = document.querySelector('.tryhackme1[data-src]');
if (thmFrame) {
    const loadThm = () => {
        if (!thmFrame.src && thmFrame.dataset.src) thmFrame.src = thmFrame.dataset.src;
    };
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                loadThm();
                obs.disconnect();
            }
        }, { rootMargin: '200px' });
        obs.observe(thmFrame);
    } else {
        setTimeout(loadThm, 1000);
    }
}

// Phishing joke button
const warningBtn = document.getElementById('warning');
if (warningBtn) {
    warningBtn.addEventListener('click', () => {
        alert("Congratulations! You have just pressed a phishing link and I collected all of your information, thanks! .. Just kidding.. but you get the point :)");
    });
}

// Terminal engine + quick command chips
const terminalBody = document.getElementById('terminal-body');
const crackOutput = document.getElementById('crack-output');

function typeInto(el, str, speed, callback) {
    if (!el) {
        if (callback) callback();
        return;
    }
    let idx = 0;
    function tick() {
        if (idx < str.length) {
            el.textContent += str[idx++];
            setTimeout(tick, speed);
        } else if (callback) {
            setTimeout(callback, 220);
        }
    }
    tick();
}

const sequence = [
    { cmd: 'cmd1', out: 'out1', c: ' whoami', o: '→ Stevan Glavaški — IT Graduate & Python Developer in Training' },
    { cmd: 'cmd2', out: 'out2', c: ' skills', o: '→ Python · JavaScript · Java · HTML/CSS · MySQL · Linux' },
    { cmd: 'cmd3', out: 'out3', c: ' status', o: '→ Building Python tools · TryHackMe active · Open to work 🇷🇸' },
    { cmd: 'cmd4', out: 'out4', c: ' github', o: null },
];

function runSequence(index, done) {
    if (index >= sequence.length) {
        if (done) done();
        return;
    }
    const s = sequence[index];
    const cmdEl = document.getElementById(s.cmd);
    const outEl = document.getElementById(s.out);
    typeInto(cmdEl, s.c, 40, () => {
        if (s.out === 'out4' && outEl) {
            outEl.innerHTML = '→ <a href="https://github.com/GnuWorm32o5" target="_blank" rel="noopener noreferrer" class="terminal-link">github.com/GnuWorm32o5</a> · 15+ repositories';
            setTimeout(() => runSequence(index + 1, done), 300);
        } else {
            typeInto(outEl, s.o, 12, () => runSequence(index + 1, done));
        }
    });
}

const passwords = [
    "123456","password","iloveyou","admin","letmein","monkey","dragon","master",
    "qwerty","superman","batman","shadow","welcome","root","toor","hack",
    "pass123","admin123","secret","matrix","ninja","hunter","phoenix","kali",
    "metasploit","nmap","wireshark","burpsuite","hashcat","netcat","hydra"
];

let pwIndex = 0;
function nextPassword() {
    if (!crackOutput || document.hidden) {
        setTimeout(nextPassword, 500);
        return;
    }
    const pw = passwords[pwIndex % passwords.length];
    pwIndex++;
    const isCracked = pwIndex % 29 === 0;

    const line = document.createElement('div');
    line.className = 'crack-entry' + (isCracked ? ' found' : '');
    line.textContent = isCracked
        ? `[FOUND] ${pw} → CRACKED ✓`
        : `[${String(pwIndex).padStart(6, '0')}] Trying: ${pw}`;

    crackOutput.appendChild(line);
    while (crackOutput.children.length > 10) {
        crackOutput.removeChild(crackOutput.firstElementChild);
    }
    if (terminalBody) terminalBody.scrollTop = terminalBody.scrollHeight;
    setTimeout(nextPassword, 160);
}

function startHashcat() {
    const divider = document.getElementById('divider');
    const hcLine = document.getElementById('hashcat-line');
    const cmd5 = document.getElementById('cmd5');
    if (divider) divider.style.display = 'block';
    if (hcLine) hcLine.style.display = 'flex';
    typeInto(cmd5, ' hashcat --attack-mode 0 hash.txt rockyou.txt', 32, () => {
        ['hc1', 'hc2', 'hc3'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'block';
        });
        setTimeout(nextPassword, 250);
    });
}

runSequence(0, startHashcat);

const quickResponses = {
    whoami: '→ Stevan Glavaški — IT Graduate (2020), Python/Java Dev & Security Enthusiast.',
    skills: '→ Python (Tkinter, Pygame), Java (Swing, Android), JS, HTML/CSS, SQL, Linux & PC Hardware.',
    certs:  '→ B.Sc. IT · SQL · TryHackMe Pre Security · Coddy Python · Cyber Security 101 (In Progress).'
};

document.querySelectorAll('.term-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        if (!crackOutput) return;
        const cmd = btn.dataset.cmd;
        const entry = document.createElement('div');
        entry.className = 'crack-entry found';
        entry.textContent = `$ ${cmd} ${quickResponses[cmd] || ''}`;
        crackOutput.appendChild(entry);
        while (crackOutput.children.length > 10) {
            crackOutput.removeChild(crackOutput.firstElementChild);
        }
        if (terminalBody) terminalBody.scrollTop = terminalBody.scrollHeight;
    });
});

// Projects Category Filter & Live Search
const filterButtons = document.querySelectorAll('.filter-pill');
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const searchInput = document.getElementById('project-search');
let activeCategory = 'all';

function applyProjectFilters() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    projectCards.forEach(card => {
        const cat = card.dataset.category || '';
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === 'all' || cat === activeCategory;
        const matchesQuery = !query || text.includes(query);
        card.classList.toggle('hidden', !(matchesCat && matchesQuery));
    });
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.filter || 'all';
        applyProjectFilters();
    });
});

if (searchInput) {
    searchInput.addEventListener('input', applyProjectFilters);
}

// Utilities: On-demand IP Checker
async function fetchIP() {
    const ipVal = document.getElementById('ip-value');
    const locVal = document.getElementById('ip-location');
    const ispVal = document.getElementById('ip-isp');
    if (!ipVal) return;

    ipVal.textContent = 'fetching...';
    locVal.textContent = 'fetching...';
    ispVal.textContent = 'fetching...';

    const controller = new AbortController();
    const tid = setTimeout(() => controller.abort(), 5000);

    try {
        const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        clearTimeout(tid);
        if (!res.ok) throw new Error('HTTP error');
        const data = await res.json();
        ipVal.textContent = data.ip || 'N/A';
        locVal.textContent = (data.city && data.country_name) ? `${data.city}, ${data.country_name}` : 'N/A';
        ispVal.textContent = data.org || 'N/A';
    } catch {
        clearTimeout(tid);
        ipVal.textContent = 'Unavailable / Blocked';
        locVal.textContent = '—';
        ispVal.textContent = '—';
    }
}

document.getElementById('check-ip-btn')?.addEventListener('click', fetchIP);

document.getElementById('copy-ip-btn')?.addEventListener('click', (e) => {
    const ip = document.getElementById('ip-value')?.textContent;
    if (!ip || ['fetching...', 'click Check IP', 'Unavailable / Blocked'].includes(ip)) return;
    navigator.clipboard.writeText(ip).then(() => {
        const btn = e.currentTarget;
        btn.textContent = 'Copied! ✓';
        setTimeout(() => (btn.textContent = 'Copy IP'), 2000);
    });
});

// Utilities: Password Strength & CSPRNG Generator
const pwInput = document.getElementById('pw-input');
const pwBar = document.getElementById('pw-bar');
const pwLabel = document.getElementById('pw-label');
const pwToggle = document.getElementById('pw-toggle');

const checks = {
    length:  { el: document.getElementById('chk-length'),  test: p => p.length >= 8,           msg: '8+ characters' },
    upper:   { el: document.getElementById('chk-upper'),   test: p => /[A-Z]/.test(p),         msg: 'Uppercase letter' },
    lower:   { el: document.getElementById('chk-lower'),   test: p => /[a-z]/.test(p),         msg: 'Lowercase letter' },
    number:  { el: document.getElementById('chk-number'),  test: p => /[0-9]/.test(p),         msg: 'Number' },
    special: { el: document.getElementById('chk-special'), test: p => /[^A-Za-z0-9]/.test(p), msg: 'Special character (!@#$...)' },
};

const levels = [
    { label: 'Too Short',   color: '#71717a', width: '8%'   },
    { label: 'Weak',        color: '#f43f5e', width: '25%'  },
    { label: 'Fair',        color: '#f59e0b', width: '50%'  },
    { label: 'Strong',      color: '#d4d4d8', width: '75%'  },
    { label: 'Very Strong', color: '#ffffff', width: '100%' },
];

pwInput?.addEventListener('input', () => {
    const p = pwInput.value;
    if (!p) {
        pwBar.style.width = '0%';
        pwLabel.textContent = '—';
        pwLabel.style.color = '#71717a';
        Object.values(checks).forEach(c => {
            c.el.textContent = `✗ ${c.msg}`;
            c.el.classList.remove('pass');
        });
        return;
    }
    let score = 0;
    Object.values(checks).forEach(c => {
        const ok = c.test(p);
        if (ok) score++;
        c.el.textContent = `${ok ? '✓' : '✗'} ${c.msg}`;
        c.el.classList.toggle('pass', ok);
    });
    const lvl = levels[p.length < 4 ? 0 : score];
    pwBar.style.width = lvl.width;
    pwBar.style.backgroundColor = lvl.color;
    pwLabel.textContent = lvl.label;
    pwLabel.style.color = lvl.color;
});

pwToggle?.addEventListener('click', () => {
    const hidden = pwInput.type === 'password';
    pwInput.type = hidden ? 'text' : 'password';
    pwToggle.textContent = hidden ? '🙈' : '👁';
});

function randomInt(max) {
    if (window.crypto?.getRandomValues) {
        const arr = new Uint32Array(1);
        window.crypto.getRandomValues(arr);
        return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
}

document.getElementById('pw-gen-btn')?.addEventListener('click', () => {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const all = upper + lower + numbers + special;

    const chars = [
        upper[randomInt(upper.length)],
        lower[randomInt(lower.length)],
        numbers[randomInt(numbers.length)],
        special[randomInt(special.length)],
    ];
    for (let i = chars.length; i < 20; i++) chars.push(all[randomInt(all.length)]);
    for (let i = chars.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    document.getElementById('pw-generated').textContent = chars.join('');
});

document.getElementById('pw-copy-btn')?.addEventListener('click', (e) => {
    const pw = document.getElementById('pw-generated')?.textContent;
    if (!pw || pw === 'Click generate to get a password') return;
    navigator.clipboard.writeText(pw).then(() => {
        const btn = e.currentTarget;
        btn.textContent = 'Copied! ✓';
        setTimeout(() => (btn.textContent = 'Copy'), 2000);
    });
});

// Utilities: User Agent Inspector
(function detectUA() {
    const ua = navigator.userAgent;
    let browser = 'Unknown';
    if (ua.includes('Edg/'))         browser = 'Microsoft Edge';
    else if (ua.includes('OPR/'))    browser = 'Opera';
    else if (ua.includes('Brave'))   browser = 'Brave';
    else if (ua.includes('Chrome'))  browser = 'Chrome';
    else if (ua.includes('Firefox')) browser = 'Firefox';
    else if (ua.includes('Safari'))  browser = 'Safari';

    let os = 'Unknown';
    if (ua.includes('Windows NT 10'))    os = 'Windows 10/11';
    else if (ua.includes('Windows'))     os = 'Windows';
    else if (ua.includes('Android'))     os = 'Android';
    else if (ua.includes('iPhone'))      os = 'iOS (iPhone)';
    else if (ua.includes('iPad'))        os = 'iOS (iPad)';
    else if (ua.includes('Mac'))         os = 'macOS';
    else if (ua.includes('Linux'))       os = 'Linux';

    let device = 'Desktop';
    if (ua.includes('Mobile'))                              device = 'Mobile';
    else if (ua.includes('Tablet') || ua.includes('iPad')) device = 'Tablet';

    document.getElementById('ua-browser').textContent = browser;
    document.getElementById('ua-os').textContent      = os;
    document.getElementById('ua-device').textContent  = device;
    document.getElementById('ua-lang').textContent    = navigator.language || '—';
    document.getElementById('ua-raw').textContent     = ua;
})();

document.getElementById('copy-ua-btn')?.addEventListener('click', (e) => {
    navigator.clipboard.writeText(navigator.userAgent).then(() => {
        const btn = e.currentTarget;
        btn.textContent = 'Copied! ✓';
        setTimeout(() => (btn.textContent = 'Copy Raw UA'), 2000);
    });
});

// Music Player
// const tracks = [
//     { name: "A$AP - skyl1ne", src: "/music/A$AP Rocky, $UICIDEBOY$, Denzel Curry - SKYLINE (Music Video).mp3" },
//     { name: "Gorillaz - Fl1nt Beastwood", src: "/music/Gorillaz - Clint Eastwood (Official Video).mp3" },
//     { name: "Kid Cudi - daynnite", src: "/music/Kid Cudi - Day 'N' Nite .mp3" },
//     { name: "Wiz Khalifa -med1cated", src: "/music/Wiz Khalifa - Medicated feat. Chevy Woods & Juicy J [Official Audio].mp3" },
//     { name: "The Notorious B.I.G - P4rty", src: "/music/Biggie Smalls - Party & Bullshit .mp3" },
//     { name: "*bonus* cr4sh_bandic00t", src: "/music/Crash Bandicoot OST - Main Menu.mp3" }
// ];

// const audio = document.getElementById('audio-player');
// const playBtn = document.getElementById('play-btn');
// const prevBtn = document.getElementById('prev-btn');
// const nextBtn = document.getElementById('next-btn');
// const songName = document.getElementById('song-name');
// const progressBar = document.getElementById('progress-bar');
// const currentTimeEl = document.getElementById('current-time');
// const totalTimeEl = document.getElementById('total-time');
// const volSlider = document.getElementById('volume-slider');
// const volIcon = document.getElementById('vol-icon');

// let currentTrack = 0;
// let isPlaying = false;

// function formatTime(secs) {
//     if (!Number.isFinite(secs) || secs < 0) return '0:00';
//     const m = Math.floor(secs / 60);
//     const s = Math.floor(secs % 60);
//     return `${m}:${s.toString().padStart(2, '0')}`;
// }

// function loadTrack(idx) {
//     if (!audio) return;
//     audio.src = tracks[idx].src;
//     if (songName) songName.textContent = tracks[idx].name;
//     if (volSlider) audio.volume = parseFloat(volSlider.value);
// }

// function playTrack() {
//     if (!audio) return;
//     audio.play().catch(() => {});
//     isPlaying = true;
//     if (playBtn) playBtn.innerHTML = '&#9646;&#9646;';
// }

// function pauseTrack() {
//     if (!audio) return;
//     audio.pause();
//     isPlaying = false;
//     if (playBtn) playBtn.innerHTML = '&#9654;';
// }

// playBtn?.addEventListener('click', () => (isPlaying ? pauseTrack() : playTrack()));
// prevBtn?.addEventListener('click', () => {
//     currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
//     loadTrack(currentTrack);
//     playTrack();
// });
// nextBtn?.addEventListener('click', () => {
//     currentTrack = (currentTrack + 1) % tracks.length;
//     loadTrack(currentTrack);
//     playTrack();
// });

// audio?.addEventListener('ended', () => {
//     currentTrack = (currentTrack + 1) % tracks.length;
//     loadTrack(currentTrack);
//     playTrack();
// });

// audio?.addEventListener('timeupdate', () => {
//     if (!audio.duration) return;
//     progressBar.value = (audio.currentTime / audio.duration) * 100;
//     currentTimeEl.textContent = formatTime(audio.currentTime);
//     totalTimeEl.textContent = formatTime(audio.duration);
// });

// progressBar?.addEventListener('input', () => {
//     if (!audio.duration) return;
//     audio.currentTime = (progressBar.value / 100) * audio.duration;
// });

// volSlider?.addEventListener('input', () => {
//     audio.volume = parseFloat(volSlider.value);
//     volIcon.textContent = audio.volume === 0 ? '🔇' : audio.volume < 0.5 ? '🔉' : '🔊';
// });

// volIcon?.addEventListener('click', () => {
//     if (audio.volume > 0) {
//         volSlider.dataset.prev = volSlider.value;
//         audio.volume = 0;
//         volSlider.value = 0;
//         volIcon.textContent = '🔇';
//     } else {
//         const prev = parseFloat(volSlider.dataset.prev) || 0.7;
//         audio.volume = prev;
//         volSlider.value = prev;
//         volIcon.textContent = '🔊';
//     }
// });

// loadTrack(currentTrack);
