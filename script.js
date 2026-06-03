/* ==========================================
   SANJANA'S BIRTHDAY WEBSITE - INTERACTIVE ENGINE
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Bind Global Interactions to Setup Audio Context
  window.addEventListener('click', initAudioContext, { once: true });
  window.addEventListener('touchstart', initAudioContext, { once: true });

  // 1. PRELOADER ENGINE
  simulatePreloader();

  // 2. CURSOR ENGINE (DESKTOP ONLY)
  setupCustomCursor();

  // 3. BACKGROUND MUSIC & THEME CONTROLS
  setupNavbarControls();

  // 4. HERO PARTICLES & INTERACTIVE CAKE
  setupHeroEngine();

  // 5. MEMORY STORY CARDS (SWIPE & SNAP CAROUSEL)
  setupMemoryCarousel();

  // 6. VIDEO MEMORIES INTERACTIVE PLAYER
  setupVideoPlayers();

  // 7. SCROLL INTERSECTION OBSERVER FOR CARD REVEALS
  setupScrollReveals();

  // 8. ENVELOPE & WAX SEAL LETTERS
  setupLetterEnvelope();

  // 9. DREAMS & WISHES INTERACTIVE STAR SYSTEM
  setupDreamWishes();

  // 10. FINAL SURPRISE & CELEBRATION SEQUENCER
  setupFinalCelebration();
});


/* ==========================================
   AUDIO SYNTHESIZER (WEB AUDIO API)
   ========================================== */
let audioCtx = null;

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// Pentatonic scale notes (frequencies in Hz)
const chimeScale = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.00, // G4
  440.00, // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.00, // A5
  1046.50 // C6
];

/**
 * Play a magical synthesized chime note
 */
function playSynthChime(frequency, type = 'sine', duration = 1.8) {
  initAudioContext();
  if (!audioCtx) return;

  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  const filterNode = audioCtx.createBiquadFilter();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  // Filter out harsh highs for triangle, keep it warm
  filterNode.type = 'lowpass';
  filterNode.frequency.setValueAtTime(1500, audioCtx.currentTime);

  // Soft fade-out envelope
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

  osc.connect(filterNode);
  filterNode.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + duration);
}

/**
 * Play a cascading arpeggio chord of harp notes
 */
function playHarpCascade() {
  initAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  // Beautiful C Major Pentatonic chords cascading upward
  const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00];

  notes.forEach((freq, index) => {
    const delay = index * 0.1;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + delay);
    
    gainNode.gain.setValueAtTime(0, now + delay);
    gainNode.gain.linearRampToValueAtTime(0.12, now + delay + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + delay + 2.5);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start(now + delay);
    osc.stop(now + delay + 2.5);
  });
}


/* ==========================================
   1. PRELOADER ENGINE
   ========================================== */
function simulatePreloader() {
  const preloader = document.getElementById('preloader');
  const progress = document.getElementById('loaderProgress');
  const percentText = document.getElementById('loaderPercent');
  
  let currentProgress = 0;
  
  // Simulated loading sequence
  const interval = setInterval(() => {
    // Random step increments for realistic feel
    currentProgress += Math.floor(Math.random() * 12) + 3;
    if (currentProgress >= 100) {
      currentProgress = 100;
      clearInterval(interval);
      
      // Close preloader
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        
        // Trigger Intro Typing
        startIntroSequence();
      }, 500);
    }
    progress.style.width = currentProgress + '%';
    percentText.textContent = currentProgress + '%';
  }, 100);

  // Force preloader completion on page loaded
  window.addEventListener('load', () => {
    currentProgress = 100;
  });
}


/* ==========================================
   2. INTRO TYPING OVERLAY ENGINE
   ========================================== */
function startIntroSequence() {
  const overlay = document.getElementById('introOverlay');
  const skyCanvas = document.getElementById('introSky');
  const textEl = document.getElementById('introMessage');
  
  // Render Intro Sky Particles
  const ctx = skyCanvas.getContext('2d');
  let animationId;
  
  function resizeCanvas() {
    skyCanvas.width = window.innerWidth;
    skyCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Create stars
  const stars = [];
  for (let i = 0; i < 80; i++) {
    stars.push({
      x: Math.random() * skyCanvas.width,
      y: Math.random() * skyCanvas.height,
      radius: Math.random() * 1.5,
      twinkleSpeed: 0.01 + Math.random() * 0.03,
      alpha: Math.random()
    });
  }
  
  function animateIntroSky() {
    ctx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);
    ctx.fillStyle = '#080514';
    ctx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);
    
    // Draw stars
    stars.forEach(star => {
      star.alpha += star.twinkleSpeed;
      if (star.alpha > 1 || star.alpha < 0) {
        star.twinkleSpeed = -star.twinkleSpeed;
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, star.alpha))})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    
    animationId = requestAnimationFrame(animateIntroSky);
  }
  animateIntroSky();
  
  // Text Sequencer
  const messages = [
    "आज का दिन कोई आम दिन नहीं है...",
    "क्योंकि आज एक बेहद खास और प्यारी इंसान का जन्मदिन है ✨"
  ];
  
  let currentMsgIndex = 0;
  
  function typeMessage(text, callback) {
    textEl.innerHTML = "";
    textEl.classList.add('visible');
    
    let charIndex = 0;
    const typingInterval = setInterval(() => {
      textEl.innerHTML += text[charIndex];
      charIndex++;
      if (charIndex >= text.length) {
        clearInterval(typingInterval);
        setTimeout(callback, 2200); // Wait elegantly before next action
      }
    }, 60);
  }
  
  function runSequencer() {
    if (currentMsgIndex < messages.length) {
      typeMessage(messages[currentMsgIndex], () => {
        textEl.classList.remove('visible');
        setTimeout(() => {
          currentMsgIndex++;
          runSequencer();
        }, 1000); // Pause in fade out
      });
    } else {
      // Completed, fade out intro sky
      overlay.style.opacity = '0';
      overlay.style.visibility = 'hidden';
      
      setTimeout(() => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', resizeCanvas);
        
        // Trigger Hero entry animations
        document.querySelector('.hero-content').classList.add('revealed');
      }, 1000);
    }
  }
  
  setTimeout(runSequencer, 500);
}


/* ==========================================
   3. BACKGROUND MUSIC & THEME CONTROLS
   ========================================== */
function setupNavbarControls() {
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('themeToggle');
  const themeIconSun = document.getElementById('themeIconSun');
  const musicBtn = document.getElementById('musicToggleBtn');
  const musicText = document.getElementById('musicToggleText');
  const bgMusic = document.getElementById('bgMusic');
  const progressLine = document.getElementById('scrollProgress');

  // Sticky scroll navbar effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Scroll progress line calculations
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressLine.style.width = scrolled + '%';
    
    // Back to top visibility
    const btt = document.getElementById('backToTop');
    if (window.scrollY > 500) {
      btt.classList.add('visible');
    } else {
      btt.classList.remove('visible');
    }
  });

  // Back to top trigger
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Theme Switcher
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('theme-lavender');
    const isLavender = document.body.classList.contains('theme-lavender');
    
    // Play synth chime on theme shift
    playSynthChime(isLavender ? 440 : 523.25, 'sine', 1.0);
    
    // Rotate Icon inside ball
    if (isLavender) {
      themeIconSun.setAttribute('data-lucide', 'moon');
    } else {
      themeIconSun.setAttribute('data-lucide', 'sun');
    }
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  });

  // Background Audio Controller
  let musicPromise = null;
  
  musicBtn.addEventListener('click', () => {
    initAudioContext();
    if (bgMusic.paused) {
      musicPromise = bgMusic.play();
      musicBtn.classList.add('playing');
      musicText.textContent = "संगीत बंद";
    } else {
      if (musicPromise !== null) {
        musicPromise.then(() => {
          bgMusic.pause();
          musicBtn.classList.remove('playing');
          musicText.textContent = "संगीत शुरू";
        });
      } else {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicText.textContent = "संगीत शुरू";
      }
    }
  });
}


/* ==========================================
   4. HERO CANVAS ENGINE & INTERACTIVE CAKE
   ========================================== */
function setupHeroEngine() {
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  
  let animationId;
  
  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Particle classes
  class HeroParticle {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 50;
      this.radius = 1.5 + Math.random() * 3;
      this.speedY = 0.5 + Math.random() * 1.5;
      this.speedX = (Math.random() - 0.5) * 0.8;
      this.alpha = 0.1 + Math.random() * 0.6;
      this.colorType = Math.floor(Math.random() * 3); // 0 = heart, 1 = star, 2 = petal
      this.angle = Math.random() * Math.PI * 2;
      this.spinSpeed = (Math.random() - 0.5) * 0.02;
    }
    
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.angle += this.spinSpeed;
      
      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      
      if (this.colorType === 0) {
        // Draw Heart
        ctx.fillStyle = '#ff7b90';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.radius, -this.radius * 1.5, -this.radius * 2, -this.radius / 2, 0, this.radius * 1.5);
        ctx.bezierCurveTo(this.radius * 2, -this.radius / 2, this.radius, -this.radius * 1.5, 0, 0);
        ctx.fill();
      } else if (this.colorType === 1) {
        // Draw Gold Star
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * this.radius, Math.sin((18 + i * 72) * Math.PI / 180) * this.radius);
          ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * (this.radius / 2.2), Math.sin((54 + i * 72) * Math.PI / 180) * (this.radius / 2.2));
        }
        ctx.closePath();
        ctx.fill();
      } else {
        // Draw Petal
        ctx.fillStyle = '#ffcbd5';
        ctx.beginPath();
        ctx.ellipse(0, 0, this.radius * 1.5, this.radius * 0.8, 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  
  const particles = [];
  for (let i = 0; i < 40; i++) {
    particles.push(new HeroParticle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationId = requestAnimationFrame(animate);
  }
  animate();
  
  // Interactive Cake blowout
  const cakeWrapper = document.getElementById('cakeWrapper');
  const flames = document.querySelectorAll('.flame');
  let cakeBlown = false;
  
  cakeWrapper.addEventListener('click', (e) => {
    if (cakeBlown) return;
    
    // Play warm synth wind/chime sound
    playSynthChime(659.25, 'triangle', 2.0);
    
    // Extinguish flames
    flames.forEach(f => {
      f.classList.add('flame-extinguished');
    });
    
    // Remove glow
    document.querySelector('.cake-glow').style.display = 'none';
    cakeBlown = true;
    
    // Trigger small starburst confetti from cake coordinate
    const rect = cakeWrapper.getBoundingClientRect();
    const x = (rect.left + rect.right) / 2 / window.innerWidth;
    const y = (rect.top + rect.bottom) / 2 / window.innerHeight;
    
    if (typeof confetti !== 'undefined') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { x, y },
        colors: ['#ff7b90', '#ffd700', '#ebd2ca'],
        disableForced3d: true
      });
    }
    
    cakeWrapper.title = "Make a wish! Candles blown out! 🎂✨";
  });
}


/* ==========================================
/* ==========================================
   5. MEMORY STORY CARDS (GRID LAYOUT)
   ========================================== */
function setupMemoryCarousel() {
  const carousel = document.getElementById('memoryCarousel');
  if (!carousel) return;
  const cards = carousel.querySelectorAll('.memory-card');

  // Desktop Hover Tilt Parallax Effect
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 1024) return; // Only on desktop
      const cardRect = card.getBoundingClientRect();
      const x = e.clientX - cardRect.left;
      const y = e.clientY - cardRect.top;
      
      const midX = cardRect.width / 2;
      const midY = cardRect.height / 2;
      
      const rotateX = -(y - midY) / 10;
      const rotateY = (x - midX) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      card.style.boxShadow = `0 20px 45px rgba(255, 123, 144, 0.25)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      card.style.boxShadow = '';
    });
  });
}


/* ==========================================
   6. VIDEO MEMORIES INTERACTIVE PLAYER
   ========================================== */
function setupVideoPlayers() {
  const cards = document.querySelectorAll('.video-card');
  const bgMusic = document.getElementById('bgMusic');

  function adjustBgMusic() {
    if (!bgMusic) return;
    let anyUnmutedVideoPlaying = false;
    document.querySelectorAll('.video-element').forEach(v => {
      if (!v.paused && !v.muted) {
        anyUnmutedVideoPlaying = true;
      }
    });
    if (anyUnmutedVideoPlaying) {
      bgMusic.volume = 0.15;
    } else {
      bgMusic.volume = 0.8;
    }
  }
  
  cards.forEach(card => {
    const video = card.querySelector('.video-element');
    const hud = card.querySelector('.video-hud');
    const hudIcon = hud.querySelector('i');
    const soundIndicator = card.querySelector('.video-sound-indicator');
    const spinner = card.querySelector('.video-spinner');
    
    // Hide spinner once video is playable
    video.addEventListener('canplay', () => {
      spinner.style.display = 'none';
      video.classList.add('loaded');
      // Autoplay muted loop on reveal (will trigger below via observer)
    });
    
    // Fallback error catcher
    video.addEventListener('error', () => {
      spinner.style.display = 'none';
      console.warn("Failed to load video element. Falling back to next source.");
    });
    
    // Mute/Unmute toggle on Sound Indicator Click
    soundIndicator.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid triggering HUD play/pause
      video.muted = !video.muted;
      
      playSynthChime(video.muted ? 293.66 : 587.33, 'sine', 0.5);
      
      if (video.muted) {
        soundIndicator.innerHTML = '<i data-lucide="volume-x" style="width:12px;height:12px;"></i> <span>म्यूट</span>';
      } else {
        soundIndicator.innerHTML = '<i data-lucide="volume-2" style="width:12px;height:12px;"></i> <span>आवाज़ चालू</span>';
      }
      adjustBgMusic();
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });

    // Play/Pause on HUD click
    hud.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        hud.style.background = 'rgba(0,0,0,0)';
        hudIcon.setAttribute('data-lucide', 'pause');
      } else {
        video.pause();
        hud.style.background = 'rgba(0,0,0,0.3)';
        hudIcon.setAttribute('data-lucide', 'play');
      }
      adjustBgMusic();
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
    
    // Auto-autoplay loop via IntersectionObserver when video is in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
          hud.style.background = 'rgba(0,0,0,0)';
          hudIcon.setAttribute('data-lucide', 'pause');
        } else {
          video.pause();
          hud.style.background = 'rgba(0,0,0,0.3)';
          hudIcon.setAttribute('data-lucide', 'play');
        }
        adjustBgMusic();
        if (typeof lucide !== 'undefined') lucide.createIcons();
      });
    }, { threshold: 0.4 });
    
    observer.observe(card);
  });
}


/* ==========================================
   7. SCROLL INTERSECTION OBSERVER
   ========================================== */
function setupScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));
}


/* ==========================================
   8. ENVELOPE & WAX SEAL LETTERS
   ========================================== */
function setupLetterEnvelope() {
  const envelope = document.getElementById('envelopeWrapper');
  
  envelope.addEventListener('click', () => {
    const isOpen = envelope.classList.contains('open');
    envelope.classList.toggle('open');
    
    // Play warm wax break chime
    if (!isOpen) {
      playSynthChime(329.63, 'triangle', 2.0); // Seal broken chime
    } else {
      playSynthChime(261.63, 'sine', 1.0); // Folded back
    }
  });
}


/* ==========================================
   9. DREAMS & WISHES INTERACTIVE CANVAS & NODES
   ========================================== */
function setupDreamWishes() {
  const sky = document.getElementById('dreamSky');
  const canvas = document.getElementById('dreamCanvas');
  const ctx = canvas.getContext('2d');
  const stars = document.querySelectorAll('.dream-star-node');
  
  let animationId;
  
  function resizeSky() {
    canvas.width = sky.offsetWidth;
    canvas.height = sky.offsetHeight;
  }
  resizeSky();
  window.addEventListener('resize', resizeSky);
  
  // Interactive particles array
  let sparkles = [];
  
  class Sparkle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 1 + Math.random() * 3;
      this.speedX = (Math.random() - 0.5) * 4;
      this.speedY = (Math.random() - 0.5) * 4 - 2; // Upward velocity
      this.alpha = 1;
      this.decay = 0.015 + Math.random() * 0.02;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.alpha -= this.decay;
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#ffd700';
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      // Draw small diamond/star particle
      ctx.moveTo(this.x, this.y - this.radius);
      ctx.lineTo(this.x + this.radius / 2, this.y);
      ctx.lineTo(this.x, this.y + this.radius);
      ctx.lineTo(this.x - this.radius / 2, this.y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  
  // Star background twinkles
  const bgStars = [];
  for (let i = 0; i < 40; i++) {
    bgStars.push({
      x: Math.random() * sky.offsetWidth,
      y: Math.random() * sky.offsetHeight,
      radius: Math.random() * 1.2,
      alpha: Math.random(),
      speed: 0.005 + Math.random() * 0.015
    });
  }
  
  function animateDreamSky() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background twinklers
    bgStars.forEach(s => {
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0) {
        s.speed = -s.speed;
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, s.alpha))})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // Update and draw sparkles
    sparkles = sparkles.filter(p => p.alpha > 0);
    sparkles.forEach(p => {
      p.update();
      p.draw();
    });
    
    animationId = requestAnimationFrame(animateDreamSky);
  }
  animateDreamSky();
  
  // Event handler for Star node clicks
  stars.forEach((node, i) => {
    node.addEventListener('click', (e) => {
      const rect = node.getBoundingClientRect();
      const skyRect = sky.getBoundingClientRect();
      
      const nodeX = rect.left - skyRect.left + rect.width / 2;
      const nodeY = rect.top - skyRect.top + rect.height / 2;
      
      // Release 20 magical sparkles
      for (let s = 0; s < 25; s++) {
        sparkles.push(new Sparkle(nodeX, nodeY));
      }
      
      // Scale star briefly
      node.style.transform = 'translate(-50%, -50%) scale(1.4)';
      setTimeout(() => {
        node.style.transform = '';
      }, 300);
      
      // Play ascending pentatonic chime frequency based on star index
      const noteFreq = chimeScale[i % chimeScale.length];
      playSynthChime(noteFreq, 'sine', 1.8);
      
      // Trigger a light mini-confetti burst from star coordinate
      if (typeof confetti !== 'undefined') {
        const xPos = (rect.left + rect.right) / 2 / window.innerWidth;
        const yPos = (rect.top + rect.bottom) / 2 / window.innerHeight;
        confetti({
          particleCount: 15,
          spread: 30,
          origin: { x: xPos, y: yPos },
          colors: ['#ffd700', '#ffffff'],
          disableForced3d: true
        });
      }
    });
  });
}


/* ==========================================
   10. FINAL SURPRISE & CELEBRATION SEQUENCER
   ========================================== */
function setupFinalCelebration() {
  const skyCanvas = document.getElementById('finalSkyCanvas');
  const ctx = skyCanvas.getContext('2d');
  
  const step1 = document.getElementById('surpriseStep1');
  const step2 = document.getElementById('surpriseStep2');
  const step3 = document.getElementById('surpriseStep3');
  const step4 = document.getElementById('surpriseStep4');
  const wishBtn = document.getElementById('makeWishBtn');
  
  // Setup sky canvas
  function resizeSky() {
    skyCanvas.width = skyCanvas.parentElement.offsetWidth;
    skyCanvas.height = skyCanvas.parentElement.offsetHeight;
  }
  resizeSky();
  window.addEventListener('resize', resizeSky);
  
  // Simple celestial scroll trigger
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startSurpriseSequence();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  observer.observe(document.getElementById('surprise'));
  
  // Celestial Star twinkler
  const finalStars = [];
  for (let i = 0; i < 70; i++) {
    finalStars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.5,
      alpha: Math.random(),
      speed: 0.01 + Math.random() * 0.02
    });
  }
  
  function animateFinalSky() {
    ctx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);
    ctx.fillStyle = '#05030f';
    ctx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);
    
    finalStars.forEach(s => {
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0) {
        s.speed = -s.speed;
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, s.alpha))})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(animateFinalSky);
  }
  animateFinalSky();

  // Cinematic Sequences
  function startSurpriseSequence() {
    // Stage 1 active (already done in HTML index)
    
    // Switch to Step 2
    setTimeout(() => {
      step1.classList.remove('active');
      setTimeout(() => {
        step2.classList.add('active');
      }, 800);
    }, 2800);
    
    // Switch to Step 3
    setTimeout(() => {
      step2.classList.remove('active');
      setTimeout(() => {
        step3.classList.add('active');
      }, 800);
    }, 6500);
  }

  // Make a Wish Celebration Trigger
  let wishTriggered = false;
  wishBtn.addEventListener('click', () => {
    if (wishTriggered) return;
    wishTriggered = true;
    
    // Play beautiful harp cascade synthesizer
    playHarpCascade();
    
    // Full screen canvas confetti explosions
    triggerConfettiStorm();
    
    // Setup Virtual Canvas Fireworks
    setupCanvasFireworks();
    
    // Show Final Blessing
    setTimeout(() => {
      step3.classList.remove('active');
      setTimeout(() => {
        step4.classList.add('active');
      }, 800);
    }, 3000);
  });
}

/**
 * Confetti Storm celebrations
 */
function triggerConfettiStorm() {
  if (typeof confetti === 'undefined') return;

  const duration = 5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  // Custom frame loop confetti generator
  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // confetti explosions from random coordinates
    confetti(Object.assign({}, defaults, { 
      particleCount, 
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
    }));
    confetti(Object.assign({}, defaults, { 
      particleCount, 
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
    }));
  }, 250);
}

/**
 * Canvas Fireworks rendering
 */
function setupCanvasFireworks() {
  const canvas = document.getElementById('fireworksCanvas');
  canvas.style.display = 'block';
  const ctx = canvas.getContext('2d');
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  
  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.radius = 1 + Math.random() * 2;
      this.color = color;
      
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 6;
      this.speedX = Math.cos(angle) * speed;
      this.speedY = Math.sin(angle) * speed;
      this.gravity = 0.05;
      this.alpha = 1;
      this.decay = 0.01 + Math.random() * 0.015;
    }
    
    update() {
      this.speedY += this.gravity;
      this.x += this.speedX;
      this.y += this.speedY;
      this.alpha -= this.decay;
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  
  let particles = [];
  
  function launchRocket() {
    const x = Math.random() * canvas.width;
    const y = canvas.height - 50;
    const targetY = canvas.height * 0.2 + Math.random() * (canvas.height * 0.4);
    const speed = 8 + Math.random() * 6;
    
    const hues = ['#ffd700', '#ff7b90', '#a29bfe', '#ff7675', '#55efc4', '#ffeaa7'];
    const color = hues[Math.floor(Math.random() * hues.length)];
    
    let rocketY = y;
    let finished = false;
    
    function animateRocket() {
      rocketY -= speed;
      
      // Draw rocket trail
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, rocketY, 2, 0, Math.PI * 2);
      ctx.fill();
      
      if (rocketY <= targetY) {
        finished = true;
        // Explode
        for (let i = 0; i < 60; i++) {
          particles.push(new FireworkParticle(x, rocketY, color));
        }
      }
      
      if (!finished) {
        requestAnimationFrame(animateRocket);
      }
    }
    animateRocket();
  }
  
  // Launch 15 rockets over 4 seconds
  let rocketsLaunched = 0;
  const launchInterval = setInterval(() => {
    launchRocket();
    rocketsLaunched++;
    if (rocketsLaunched >= 15) {
      clearInterval(launchInterval);
    }
  }, 350);
  
  let animationId;
  function animateParticles() {
    ctx.fillStyle = 'rgba(5, 3, 15, 0.2)'; // trail effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    animationId = requestAnimationFrame(animateParticles);
  }
  animateParticles();
  
  // Disable canvas render loop after 7 seconds
  setTimeout(() => {
    cancelAnimationFrame(animationId);
    canvas.style.display = 'none';
  }, 7000);
}


/* ==========================================
   11. CUSTOM DESKTOP CURSOR trail
   ========================================== */
function setupCustomCursor() {
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');
  
  if (!cursor || !follower) return;
  
  let clientX = -100;
  let clientY = -100;
  
  document.addEventListener('mousemove', (e) => {
    clientX = e.clientX;
    clientY = e.clientY;
    
    cursor.style.left = clientX + 'px';
    cursor.style.top = clientY + 'px';
  });

  // Follower smooth interpolation loop
  let followX = 0;
  let followY = 0;
  
  function updateFollower() {
    const dX = clientX - followX;
    const dY = clientY - followY;
    
    // Linear interpolation
    followX += dX * 0.15;
    followY += dY * 0.15;
    
    follower.style.left = followX + 'px';
    follower.style.top = followY + 'px';
    
    requestAnimationFrame(updateFollower);
  }
  updateFollower();
  
  // Cursor Scale Hover Interactions
  const clickables = document.querySelectorAll('a, button, .cake-wrapper, .memory-card, .video-card, .dream-star-node, .envelope-wrapper, #themeToggle');
  clickables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.6)';
      cursor.style.backgroundColor = 'rgba(255, 123, 144, 0.1)';
      cursor.style.borderColor = '#ffd700';
    });
    item.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.backgroundColor = 'transparent';
      cursor.style.borderColor = 'var(--accent-rose)';
    });
  });

  // Sparkle Trail on Click
  document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
    
    // Spawn 5 sparkles
    for (let i = 0; i < 5; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle-trail';
      sparkle.style.left = clientX + 'px';
      sparkle.style.top = clientY + 'px';
      
      const angle = Math.random() * Math.PI * 2;
      const dist = 5 + Math.random() * 20;
      sparkle.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      sparkle.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      
      document.body.appendChild(sparkle);
      setTimeout(() => {
        sparkle.remove();
      }, 800);
    }
  });

  document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
}
