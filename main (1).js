const GAME_DATA = [
  { id: 'mario', title: 'SUPER MARIO BROS', tag: 'PLATFORMER', stages: 2, code: 'SMB-85' },
  { id: 'contra', title: 'CONTRA', tag: 'RUN & GUN', stages: 2, code: 'CTR-87' },
  { id: 'pacman', title: 'PAC-MAN', tag: 'MAZE', stages: 2, code: 'PAC-80' },
  { id: 'invaders', title: 'SPACE INVADERS', tag: 'FIXED SHOOTER', stages: 3, code: 'INV-78' },
  { id: 'dk', title: 'DONKEY KONG', tag: 'PLATFORMER', stages: 2, code: 'DKG-81' },
  { id: 'tetris', title: 'TETRIS', tag: 'PUZZLE', stages: 3, code: 'TTR-84' },
  { id: 'sf2', title: 'STREET FIGHTER II', tag: 'FIGHTING', stages: 2, code: 'SF2-91' },
  { id: 'sonic', title: 'SONIC THE HEDGEHOG', tag: 'PLATFORMER', stages: 2, code: 'SNH-91' }
];

const SCORES = [
  { name: 'K.O', game: 'STREET FIGHTER II', score: 999900, date: '1991-08-01' },
  { name: 'PAC', game: 'PAC-MAN', score: 854300, date: '1980-05-22' },
  { name: 'JMP', game: 'SUPER MARIO BROS', score: 742000, date: '1985-09-13' },
  { name: 'GUN', game: 'CONTRA', score: 620500, date: '1987-02-20' },
  { name: 'BLC', game: 'TETRIS', score: 530000, date: '1984-06-06' }
];

// Initialize Lenis
const lenis = new Lenis({
  lerp: 0.1,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Custom Cursor
const cursor = document.getElementById('pixel-cursor');
let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2;
let targetX = cursorX, targetY = cursorY;

document.addEventListener('mousemove', (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

// Laggy Cursor animation for retro feel
function tickCursor() {
  cursorX += (targetX - cursorX) * 0.2;
  cursorY += (targetY - cursorY) * 0.2;
  if(cursor) {
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
  }
  requestAnimationFrame(tickCursor);
}
tickCursor();

// Scramble Text Utility
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?#$*@%';
function scrambleText(element, finalString, duration = 800) {
  let start = Date.now();
  let interval = setInterval(() => {
    let now = Date.now();
    let progress = (now - start) / duration;
    
    if (progress >= 1) {
      clearInterval(interval);
      element.innerText = finalString;
      return;
    }
    
    let scrambled = finalString.split('').map((char, index) => {
      if (char === ' ') return ' ';
      return progress > (index / finalString.length) 
        ? finalString[index] 
        : chars[Math.floor(Math.random() * chars.length)];
    }).join('');
    
    element.innerText = scrambled;
  }, 40);
}

// Layout Setup
const hubGrid = document.getElementById('hub-grid');
const heroTitle = document.getElementById('arcade-title');

// Populate Hub
GAME_DATA.forEach((game, index) => {
  const card = document.createElement('div');
  card.className = 'game-card';
  card.dataset.id = game.id;
  card.innerHTML = `
    <div class="card-top">
      <span>[${game.code}]</span>
      <span>STG: ${String(game.stages).padStart(2, '0')}</span>
    </div>
    <span class="card-title">${game.title}</span>
    <span class="card-tag">// ${game.tag}</span>
  `;
  
  card.addEventListener('mouseenter', () => {
    const titleEl = card.querySelector('.card-title');
    scrambleText(titleEl, game.title, 400);
  });
  
  card.addEventListener('click', () => {
    openGamePage(game);
  });
  
  hubGrid.appendChild(card);
});

// Populate Leaderboard
const scoreBody = document.getElementById('score-body');
SCORES.forEach((s, i) => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="${i===0 ? 'rank-1' : ''}">${String(i+1).padStart(2, '0')}</td>
    <td>${s.name}</td>
    <td>${s.game}</td>
    <td class="score-val" data-score="${s.score}">0</td>
    <td>${s.date}</td>
  `;
  scoreBody.appendChild(tr);
});

// Animations on Load
window.addEventListener('load', () => {
  // Free SplitType instead of SplitText
  const titleSplit = new SplitType('#arcade-title', { types: 'chars' });
  
  const tl = gsap.timeline();
  tl.from(titleSplit.chars, {
    y: 100,
    opacity: 0,
    stagger: 0.04,
    ease: "power3.out",
    duration: 1
  })
  .from('.hero-subline', {
    filter: 'blur(8px)',
    opacity: 0,
    duration: 0.6
  }, "-=0.2");
});

// Intersection Observers for Hub
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      gsap.fromTo(entry.target, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.game-card').forEach((card, i) => {
  card.style.opacity = '0';
  setTimeout(() => observer.observe(card), i * 50); // initial stagger delay
});

// Observer for Scores
const scoreObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const scoreVals = document.querySelectorAll('.score-val');
      scoreVals.forEach(cell => {
        const target = parseInt(cell.dataset.score);
        gsap.to(cell, {
          innerHTML: target,
          duration: 2,
          snap: { innerHTML: 1 },
          onUpdate() { cell.innerHTML = String(Math.floor(cell.innerHTML)).padStart(6, '0'); }
        });
      });
      scoreObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
scoreObserver.observe(document.querySelector('.score-table'));

// Page Transition Logic
const pageWipe = document.querySelector('.page-wipe');
const gamePage = document.getElementById('game-page');
const gamesSection = document.getElementById('games');
const heroSection = document.getElementById('hero');
const boardSection = document.getElementById('leaderboard');

function openGamePage(game) {
  const tl = gsap.timeline();
  tl.to(pageWipe, { scaleY: 1, duration: 0.5, ease: "power4.inOut" })
    .call(() => {
      // Setup Game Page Content
      document.getElementById('gp-title').innerText = game.title;
      document.getElementById('gp-code').innerText = `[${game.code}]`;
      
      const stgContainer = document.getElementById('stage-selector');
      stgContainer.innerHTML = '';
      for (let i = 1; i <= game.stages; i++) {
        const btn = document.createElement('button');
        btn.className = `stage-btn ${i===1?'active':''}`;
        btn.innerText = `[STAGE_0${i}]`;
        stgContainer.appendChild(btn);
      }
      
      // Init specific game loop in games.js
      if (window.initGameData) window.initGameData(game);

      heroSection.style.display = 'none';
      gamesSection.style.display = 'none';
      boardSection.style.display = 'none';
      gamePage.style.display = 'block';
      window.scrollTo(0,0);
    })
    .to(pageWipe, { scaleY: 0, transformOrigin: 'bottom', duration: 0.5, ease: "power4.inOut" })
    .set(pageWipe, { transformOrigin: 'top' });
}

document.getElementById('back-to-hub').addEventListener('click', () => {
    if (window.stopGameLoop) window.stopGameLoop();
    
    const tl = gsap.timeline();
    tl.to(pageWipe, { scaleY: 1, duration: 0.5, ease: "power4.inOut" })
      .call(() => {
        gamePage.style.display = 'none';
        heroSection.style.display = 'flex';
        gamesSection.style.display = 'block';
        boardSection.style.display = 'block';
        window.scrollTo(0, document.getElementById('games').offsetTop - 100);
      })
      .to(pageWipe, { scaleY: 0, transformOrigin: 'bottom', duration: 0.5, ease: "power4.inOut" })
      .set(pageWipe, { transformOrigin: 'top' });
});

document.getElementById('scroll-to-games').addEventListener('click', () => {
  lenis.scrollTo('#games', { offset: -100 });
});
