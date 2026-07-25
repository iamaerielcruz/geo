/* =========================================================
   A LITTLE WORLD MADE JUST FOR YOU — script.js
   Organized by section. Search for "EDIT ME" to find the
   spots you'll most likely want to personalize.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     LOADING SCREEN
  --------------------------------------------------------- */
  const loadingScreen = document.getElementById('loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => loadingScreen.classList.add('hidden'), 900);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => loadingScreen.classList.add('hidden'), 2500);

  /* ---------------------------------------------------------
     BEGIN JOURNEY BUTTON
  --------------------------------------------------------- */
  document.getElementById('begin-btn').addEventListener('click', () => {
    document.getElementById('ocean').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
     SCROLL PROGRESS WAVE + SECTION NAV + FADE-INS
  --------------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll('.section'));
  const navDots = Array.from(document.querySelectorAll('.nav-dot'));
  const progressPath = document.getElementById('progress-wave-path');
  const pathLength = 1400; // matches stroke-dasharray in CSS

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? scrollTop / docHeight : 0;
    progressPath.style.strokeDashoffset = pathLength - ratio * pathLength;
  }

  function updateActiveNav() {
    let currentIndex = 0;
    sections.forEach((sec, i) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.5) currentIndex = i;
    });
    navDots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  window.addEventListener('scroll', () => {
    updateProgress();
    updateActiveNav();
  }, { passive: true });
  updateProgress();
  updateActiveNav();

  navDots.forEach(dot => {
    dot.addEventListener('click', () => {
      document.getElementById(dot.dataset.target).scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Generic fade / slide-in on scroll using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.section-title, .fade-up, .timeline-stop').forEach(el => observer.observe(el));

  /* ---------------------------------------------------------
     CURSOR GLOW
  --------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursor-glow');
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });

  /* ---------------------------------------------------------
     MOUSE PARALLAX (landing clouds / stars, subtle)
  --------------------------------------------------------- */
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    document.querySelectorAll('.clouds-layer').forEach(el => {
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
  });

  /* ---------------------------------------------------------
     FLOATING HEARTS ON CLICK (global, subtle)
  --------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('.no-heart-fx')) return;
    const heart = document.createElement('div');
    heart.textContent = '💙';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '1rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = 9998;
    heart.style.transform = 'translate(-50%,-50%)';
    heart.style.transition = 'transform 1s ease, opacity 1s ease';
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(-50%, -140%) scale(1.4)`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 1050);
  });

  /* ---------------------------------------------------------
     OCEAN SECTION: bubbles, ripple hearts on click
  --------------------------------------------------------- */
  const bubbleContainer = document.getElementById('bubbles');
  function spawnBubble() {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 4 + Math.random() * 10;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + '%';
    b.style.animationDuration = (4 + Math.random() * 5) + 's';
    bubbleContainer.appendChild(b);
    setTimeout(() => b.remove(), 9000);
  }
  setInterval(spawnBubble, 500);

  const oceanArea = document.getElementById('ocean-click-area');
  const rippleContainer = document.getElementById('ripple-container');
  oceanArea.addEventListener('click', (e) => {
    const rect = oceanArea.getBoundingClientRect();
    const heart = document.createElement('div');
    heart.className = 'ripple-heart';
    heart.textContent = '💙';
    heart.style.left = (e.clientX - rect.left) + 'px';
    heart.style.top = (e.clientY - rect.top) + 'px';
    rippleContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
  });

  /* ---------------------------------------------------------
     DRIVING SECTION: stars + street lights generation
  --------------------------------------------------------- */
  const drivingStars = document.getElementById('driving-stars');
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('span');
    s.style.position = 'absolute';
    s.style.width = '2px';
    s.style.height = '2px';
    s.style.borderRadius = '50%';
    s.style.background = '#fff';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.opacity = (0.3 + Math.random() * 0.7).toString();
    drivingStars.appendChild(s);
  }

  const streetLights = document.getElementById('street-lights');
  for (let i = 0; i < 8; i++) {
    const light = document.createElement('span');
    light.style.animationDuration = (3 + Math.random() * 2) + 's';
    light.style.animationDelay = (-i * 1.2) + 's';
    light.style.top = '0';
    streetLights.appendChild(light);
  }

  /* ---------------------------------------------------------
     AVIATION SECTION: heart explosion on plane click
  --------------------------------------------------------- */
  const planeWrap = document.getElementById('plane-wrap');
  const heartExplosion = document.getElementById('heart-explosion');
  planeWrap.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = planeWrap.getBoundingClientRect();
    const parentRect = heartExplosion.getBoundingClientRect();
    const originX = rect.left - parentRect.left + rect.width / 2;
    const originY = rect.top - parentRect.top + rect.height / 2;
    for (let i = 0; i < 10; i++) {
      const h = document.createElement('div');
      h.className = 'explosion-heart';
      h.textContent = '💙';
      const angle = (Math.PI * 2 * i) / 10;
      const dist = 60 + Math.random() * 40;
      h.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      h.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      h.style.left = originX + 'px';
      h.style.top = originY + 'px';
      heartExplosion.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }
  });

  /* ---------------------------------------------------------
     TRAVEL MAP: destination info cards
     EDIT ME: change these descriptions to your own memories/plans
  --------------------------------------------------------- */
  const destinations = {
    japan: { title: 'Japan', text: 'Neon cities, quiet temples, and enough aviation history to keep him happy for weeks.' },
    korea: { title: 'South Korea', text: 'Street food, city lights, and skies full of planes worth watching from a rooftop.' },
    switzerland: { title: 'Switzerland', text: 'Alpine blue lakes that might just be his favorite shade of blue in the world.' },
    italy: { title: 'Italy', text: 'Coastlines, comfort food (sorry, spaghetti), and sunsets over the water.' },
    philippines: { title: 'Philippines', text: 'Home. Where all of this began — the ocean, the food, the road trips.' }
  };
  const destinationCard = document.getElementById('destination-card');
  document.querySelectorAll('.pin').forEach(pin => {
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      const data = destinations[pin.dataset.place];
      if (!data) return;
      destinationCard.innerHTML = `<h3>${data.title}</h3><p>${data.text}</p>`;
      destinationCard.classList.add('visible');
    });
  });
  document.getElementById('world-map').addEventListener('click', (e) => {
    if (!e.target.classList.contains('pin')) destinationCard.classList.remove('visible');
  });

  /* ---------------------------------------------------------
     SPAGHETTI SECTION: floating mini hearts
  --------------------------------------------------------- */
  const spaghettiHearts = document.getElementById('spaghetti-hearts');
  function spawnMiniHeart() {
    const h = document.createElement('div');
    h.className = 'mini-heart';
    h.textContent = '💙';
    h.style.left = (20 + Math.random() * 60) + '%';
    h.style.animationDuration = (4 + Math.random() * 2) + 's';
    spaghettiHearts.appendChild(h);
    setTimeout(() => h.remove(), 6000);
  }
  setInterval(spawnMiniHeart, 1400);

  /* ---------------------------------------------------------
     FAVORITE SONG: vinyl player
     EDIT ME: set the <audio id="song-audio"> src attribute in
     index.html to your own file, e.g. src="audio/obey.mp3"
  --------------------------------------------------------- */
  const audio = document.getElementById('song-audio');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const vinyl = document.getElementById('vinyl');
  const tonearm = document.getElementById('tonearm');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const currentTimeEl = document.getElementById('current-time');
  const totalTimeEl = document.getElementById('total-time');
  const volumeSlider = document.getElementById('volume-slider');

  function formatTime(sec) {
    if (!isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  playPauseBtn.addEventListener('click', () => {
    if (!audio.src) {
      // No audio file has been added yet — just animate the vinyl for feel.
      vinyl.classList.toggle('playing');
      tonearm.classList.toggle('playing');
      const isPlaying = vinyl.classList.contains('playing');
      playIcon.style.display = isPlaying ? 'none' : 'block';
      pauseIcon.style.display = isPlaying ? 'block' : 'none';
      return;
    }
    if (audio.paused) audio.play(); else audio.pause();
  });

  audio.addEventListener('play', () => {
    vinyl.classList.add('playing');
    tonearm.classList.add('playing');
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  });
  audio.addEventListener('pause', () => {
    vinyl.classList.remove('playing');
    tonearm.classList.remove('playing');
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  });
  audio.addEventListener('loadedmetadata', () => { totalTimeEl.textContent = formatTime(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    currentTimeEl.textContent = formatTime(audio.currentTime);
    progressFill.style.width = (audio.currentTime / audio.duration * 100 || 0) + '%';
  });
  progressBar.addEventListener('click', (e) => {
    if (!audio.duration) return;
    const rect = progressBar.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
  });
  volumeSlider.addEventListener('input', () => { audio.volume = volumeSlider.value; });
  audio.volume = volumeSlider.value;

  /* ---------------------------------------------------------
     AMBIENT OCEAN SOUND TOGGLE
     EDIT ME: point this at your own ambient ocean sound file
  --------------------------------------------------------- */
  const ambientAudio = new Audio(); // e.g. new Audio('audio/ocean-ambience.mp3')
  ambientAudio.loop = true;
  ambientAudio.volume = 0.25;
  const soundToggle = document.getElementById('sound-toggle');
  let ambientPlaying = false;
  soundToggle.addEventListener('click', () => {
    if (!ambientAudio.src) {
      soundToggle.classList.toggle('muted');
      return; // no file added yet, just toggles the icon state
    }
    if (ambientPlaying) { ambientAudio.pause(); } else { ambientAudio.play(); }
    ambientPlaying = !ambientPlaying;
    soundToggle.classList.toggle('muted', !ambientPlaying);
  });

  /* ---------------------------------------------------------
     LETTER SECTION: fireflies + petals generation
  --------------------------------------------------------- */
  const fireflies = document.getElementById('fireflies');
  for (let i = 0; i < 16; i++) {
    const f = document.createElement('div');
    f.className = 'firefly';
    f.style.left = Math.random() * 100 + '%';
    f.style.top = 40 + Math.random() * 55 + '%';
    f.style.animationDuration = (5 + Math.random() * 5) + 's';
    f.style.animationDelay = (Math.random() * 5) + 's';
    fireflies.appendChild(f);
  }
  const petalsContainer = document.getElementById('petals');
  const petalChars = ['❀', '✿', '❁'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petalChars[Math.floor(Math.random() * petalChars.length)];
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (10 + Math.random() * 8) + 's';
    p.style.animationDelay = (-Math.random() * 15) + 's';
    p.style.fontSize = (0.7 + Math.random() * 0.6) + 'rem';
    petalsContainer.appendChild(p);
  }

  /* ---------------------------------------------------------
     RESTART BUTTON
  --------------------------------------------------------- */
  document.getElementById('restart-btn').addEventListener('click', () => {
    document.getElementById('landing').scrollIntoView({ behavior: 'smooth' });
  });

});
