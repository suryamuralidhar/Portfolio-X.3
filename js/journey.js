/* V3.5 — journey movement, milestone timing and configurable celebrations. */
(() => {
  const cfg = window.SURYA_CONFIG || {};
  const section = document.getElementById('story');
  const stopsRoot = document.getElementById('journeyStops');
  const path = document.getElementById('journeyRoadProgress');
  const traveller = document.getElementById('journeyTraveller');
  const halo = document.getElementById('journeyTravellerHalo');
  const avatarBack = document.querySelector('.journey-avatar-back');
  const avatarRing = document.querySelector('.journey-avatar-ring');
  const confettiRoot = document.getElementById('journeyConfetti');
  const dotsRoot = document.getElementById('journeyMilestoneDots');
  const label = document.getElementById('journeyProgressLabel');
  if (!section || !stopsRoot || !path || !traveller || !halo || !dotsRoot) return;

  const journey = cfg.journey || {};
  const milestones = journey.milestones || [];
  if (!milestones.length) return;
  const ns = 'http://www.w3.org/2000/svg';
  const length = path.getTotalLength();
  const avatarOptions = journey.avatarOptions || {};
  const avatarSize = Number(avatarOptions.size || journey.avatarSize) || 78;
  const radius = avatarSize / 2;
  const avatarTrailOffset = Math.max(0, Number(avatarOptions.trailOffset ?? journey.avatarTrailOffset) || 42);
  const avatarHref = journey.avatar || 'assets/images/journey-avatar.png';
  traveller.setAttribute('href', avatarHref);
  traveller.setAttribute('width', String(avatarSize));
  traveller.setAttribute('height', String(avatarSize));
  const clip = document.getElementById('journeyAvatarClip');
  if (clip?.firstElementChild) clip.firstElementChild.setAttribute('r', String(radius));
  [avatarBack, avatarRing].forEach(el => el?.setAttribute('r', String(radius + 1.5)));
  halo.setAttribute('r', String(radius + Number(avatarOptions.haloSize || 7)));

  path.style.strokeDasharray = String(length);
  path.style.strokeDashoffset = String(length);
  /* Milestone positions align to the moving face, not to the road's leading progress stroke. */
  const positions = milestones.map((_, i) => .03 + (i / Math.max(1, milestones.length - 1)) * .91);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  stopsRoot.innerHTML = [...milestones].reverse().map((m, displayIndex) => {
    const originalIndex = milestones.length - 1 - displayIndex;
    const number = String(displayIndex + 1).padStart(2, '0');
    return `<article class="journey-stop" data-stop="${originalIndex}"><span class="journey-stop-index">${number}</span><div><span class="journey-stop-year">${esc(m.period || m.year)}</span><h3>${esc(m.title)}</h3>${m.subtitle ? `<p class="journey-stop-subtitle">${esc(m.subtitle)}</p>` : ''}<p>${esc(m.description)}</p></div></article>`;
  }).join('');
  const stopEls = [...stopsRoot.querySelectorAll('.journey-stop')];
  positions.forEach((progress, i) => {
    const point = path.getPointAtLength(length * progress);
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', point.x); dot.setAttribute('cy', point.y); dot.setAttribute('r', '7');
    dot.setAttribute('class', 'journey-stop-dot'); dot.dataset.stop = String(i); dotsRoot.appendChild(dot);
  });

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const confettiCfg = journey.confetti || {};
  const theme = cfg.themes?.[cfg.activeTheme] || {};
  const palette = confettiCfg.palette?.length ? confettiCfg.palette : [theme.wine, theme.sand, theme.olive, theme.deep].filter(Boolean);
  let previousActive = -1;
  function burstConfetti(x, y) {
    if (!confettiRoot || confettiCfg.enabled === false) return;
    const count = clamp(Number(confettiCfg.particles) || 36, 8, 120);
    const minSize = clamp(Number(confettiCfg.particleMinSize) || 3, 2, 12);
    const maxSize = clamp(Number(confettiCfg.particleMaxSize) || 8, minSize, 18);
    const duration = clamp(Number(confettiCfg.durationMs) || 1400, 450, 3000);
    const spread = clamp(Number(confettiCfg.spread) || 90, 24, 220);
    const rotation = clamp(Number(confettiCfg.rotation) || 260, 60, 720);
    for (let i = 0; i < count; i++) {
      const isCircle = i % 4 === 0;
      const piece = document.createElementNS(ns, isCircle ? 'circle' : 'rect');
      const angle = (Math.PI * 2 * i / count) - Math.PI / 2 + (Math.random() - .5) * .24;
      const distance = spread * (.55 + Math.random() * .65);
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 12 - Math.random() * 16;
      const size = minSize + Math.random() * (maxSize - minSize);
      piece.setAttribute('class', 'journey-confetti-piece');
      piece.setAttribute('fill', palette[i % palette.length] || '#8A55D7');
      if (isCircle) { piece.setAttribute('cx', x); piece.setAttribute('cy', y); piece.setAttribute('r', String(size / 2)); }
      else { piece.setAttribute('x', x - size / 2); piece.setAttribute('y', y - size / 2); piece.setAttribute('width', String(size)); piece.setAttribute('height', String(size * 1.55)); piece.setAttribute('rx', String(size * .2)); }
      piece.style.setProperty('--confetti-x', `${dx}px`);
      piece.style.setProperty('--confetti-y', `${dy}px`);
      piece.style.setProperty('--confetti-rotation', `${rotation + Math.random() * 120}deg`);
      piece.style.animationDuration = `${duration}ms`;
      confettiRoot.appendChild(piece);
      setTimeout(() => piece.remove(), duration + 120);
    }
  }

  let audioContext = null;
  let audioUnlocked = false;
  const unlockAudio = () => {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor || audioUnlocked) return;
    try { audioContext = audioContext || new AudioCtor(); audioContext.resume?.(); audioUnlocked = true; }
    catch (_) {}
  };
  ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(type => window.addEventListener(type, unlockAudio, { once: true, passive: true }));
  function milestoneChime() {
    if (confettiCfg.sound === false) return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try {
      audioContext = audioContext || new AudioCtor();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      const volume = clamp(Number(confettiCfg.soundVolume ?? .14), .005, .3);
      const notes = Array.isArray(confettiCfg.soundFrequencies) ? confettiCfg.soundFrequencies : [880, 1174.66];
      const gap = clamp(Number(confettiCfg.soundNoteGap) || .075, .025, .25);
      const duration = clamp(Number(confettiCfg.soundNoteDuration) || .3, .12, .8);
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = confettiCfg.soundWave || 'sine';
        oscillator.frequency.value = Number(frequency) || 880;
        const start = now + index * gap;
        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + .018);
        gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
        oscillator.connect(gain); gain.connect(audioContext.destination);
        oscillator.start(start); oscillator.stop(start + duration + .02);
      });
    } catch (_) {}
  }

  let skipJourneyEffects = false;
  document.addEventListener('click', event => {
    const link = event.target.closest('a.skip-journey');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    skipJourneyEffects = true;
    history.replaceState(null, '', link.getAttribute('href'));
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
    setTimeout(() => { skipJourneyEffects = false; }, 500);
  }, true);

  let ticking = false;
  function update() {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - innerHeight);
    const progress = clamp((-rect.top) / scrollable, 0, 1);
    const travelled = length * progress;
    path.style.strokeDashoffset = String(length - travelled);
    /* The face is the milestone traveller; effects fire only when it reaches a waypoint. */
    const avatarLength = Math.max(0, travelled - avatarTrailOffset);
    const avatarProgress = avatarLength / length;
    const avatarPoint = path.getPointAtLength(avatarLength);
    traveller.setAttribute('x', String(avatarPoint.x - radius));
    traveller.setAttribute('y', String(avatarPoint.y - radius));
    const clipCircle = clip?.firstElementChild;
    if (clipCircle) { clipCircle.setAttribute('cx', String(avatarPoint.x)); clipCircle.setAttribute('cy', String(avatarPoint.y)); }
    halo.setAttribute('cx', avatarPoint.x); halo.setAttribute('cy', avatarPoint.y);
    [avatarBack, avatarRing].forEach(el => { el?.setAttribute('cx', avatarPoint.x); el?.setAttribute('cy', avatarPoint.y); });

    let active = 0;
    for (let i = 0; i < positions.length; i++) if (avatarProgress >= positions[i]) active = i;
    stopEls.forEach(el => el.classList.toggle('is-active', Number(el.dataset.stop) === active));
    [...dotsRoot.children].forEach((el, i) => el.classList.toggle('is-reached', avatarProgress >= positions[i]));
    if (previousActive >= 0 && active > previousActive && !skipJourneyEffects) {
      /* If a wheel/trackpad jump crosses multiple stops, celebrate each crossed milestone. */
      for (let i = previousActive + 1; i <= active; i++) {
        const milestonePoint = path.getPointAtLength(length * positions[i]);
        burstConfetti(milestonePoint.x, milestonePoint.y);
        milestoneChime();
      }
    }
    previousActive = active;
    if (label) label.textContent = `${String(milestones.length - active).padStart(2, '0')} / ${String(milestones.length).padStart(2, '0')}`;
  }
  function requestUpdate() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate, { passive: true });
  update();
})();
