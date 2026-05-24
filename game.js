// ==========================================
// RED BALL: NEON DEFIANCE - game.js
// ==========================================

const CANVAS_WIDTH = 960;
const CANVAS_HEIGHT = 544;
const TILE_SIZE = 32;

// Audio System using Web Audio API
const audio = {
  ctx: null,
  muted: false,
  
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  play(type) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    
    switch (type) {
      case 'jump': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(580, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
        break;
      }
      case 'bounce': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(450, now + 0.18);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
        break;
      }
      case 'checkpoint': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(480, now + 0.08);
        osc.frequency.setValueAtTime(640, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
        break;
      }
      case 'key': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(550, now);
        osc.frequency.exponentialRampToValueAtTime(1100, now + 0.08);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
        break;
      }
      case 'boost': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(750, now + 0.2);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      }
      case 'gravity': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.25);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      }
      case 'laser': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(700, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.15);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
        break;
      }
      case 'hit': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(50, now + 0.12);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
        break;
      }
      case 'boss_hurt': {
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(380, now);
        osc1.frequency.setValueAtTime(120, now + 0.06);
        osc1.frequency.setValueAtTime(280, now + 0.12);
        
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(390, now);
        osc2.frequency.setValueAtTime(130, now + 0.06);
        osc2.frequency.setValueAtTime(290, now + 0.12);
        
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc1.start(now);
        osc1.stop(now + 0.25);
        osc2.start(now);
        osc2.stop(now + 0.25);
        break;
      }
      case 'death': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(30, now + 0.45);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
        break;
      }
      case 'explosion': {
        const bufferSize = this.ctx.sampleRate * 0.4;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now);
        filter.frequency.exponentialRampToValueAtTime(40, now + 0.35);
        
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        
        noise.start(now);
        noise.stop(now + 0.4);
        break;
      }
      case 'win': {
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.07);
          gain.gain.setValueAtTime(0.08, now + i * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.07 + 0.14);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.07);
          osc.stop(now + i * 0.07 + 0.14);
        });
        break;
      }
    }
  }
};

// --- Level Map Assets ---
const LEVEL_MAPS = [
  // LEVEL 1: Neon Grids (Intro)
  [
    "############################################################",
    "#..........................................................#",
    "#..........................................................#",
    "#..........................................................#",
    "#..........................................................#",
    "#.................K........................................#",
    "#................###.....................F.................#",
    "#..............#######..................###................#",
    "#............###########...................................#",
    "#..........###############......^^.....#####..........E....#",
    "#........##################....####...#######........###...#",
    "#......#####################..#####..#########......#####..#",
    "#...P.######################################################",
    "############################################################",
    "############################################################",
    "############################################################",
    "############################################################"
  ],
  // LEVEL 2: Precision Rolling
  [
    "####################################################################################################",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#............................K.....................................................................#",
    "#...........................###....................................................................#",
    "#..........................#####.........F.......................K.................................#",
    "#..........^^............#########......###.....................###.........F......................#",
    "#........######.........###########............................#####.......###.................E...#",
    "#......##########......#############...........^^............#######......#####...............###..#",
    "#..P..############....###############.........####..S..S..S.#########....#######....^^^.....#####..#",
    "####################..###############################################..###########..####..###########",
    "####################..###############################################..###########..####..###########",
    "####################..###############################################..###########..####..###########",
    "####################..###############################################..###########..####..###########",
    "####################..###############################################..###########..####..###########",
    "####################..###############################################..###########..####..###########"
  ],
  // LEVEL 3: Boss Arena 1 (The Grid Overseer)
  [
    "##############################",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#...P........................#",
    "##############################",
    "##############################",
    "##############################",
    "##############################"
  ],
  // LEVEL 4: Gravity Alteration
  [
    "####################################################################################################",
    "#..........................#.......................................#...............................#",
    "#....#######...vvvvv.......#.................vvvvvvv...............#......vvvvv....................#",
    "#....#######..#######......#................#########..............#.....#######...................#",
    "#..........................#.....K...........#########.............#...............................#",
    "#..........................#....###................................#..........................E....#",
    "#..........................#...#####.......................F.......#.........................###...#",
    "#..........U...............#..#######.....................###......#.................D.......#####..#",
    "#........#####.............###########.............................#...............#####....#######.#",
    "#......#########...........#############...........................#.............#########..########",
    "#..P..###########..^^^^^...###############..^^^..^^^..^^^^^^^^.....#.....^^^....###########..########",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################"
  ],
  // LEVEL 5: Toxic Depths
  [
    "####################################################################################################",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..........K...................................F........................K..........................#",
    "#.........###.........^^^.....................###......................###.................^^^.....#",
    "#........#####.......#####............................................#####...............#####....#",
    "#.......#######.....#######.....^^^^^^......................S........#######.............#######...#",
    "#..P...#########...#########...########..S..S..S..S..S..S..S..S..S..#########...^^^....#########.E.#",
    "################LL####################################################################LL############",
    "################LL####################################################################LL############",
    "################LL####################################################################LL############",
    "################LL####################################################################LL############",
    "################LL####################################################################LL############",
    "################LL####################################################################LL############"
  ],
  // LEVEL 6: Boss Arena 2 (The Core Crusher)
  [
    "##############################",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#...S....................S...#",
    "#...P........................#",
    "alignment_buffer_solid########",
    "##############################",
    "##############################",
    "##############################"
  ],
  // LEVEL 7: Wind and Ice
  [
    "####################################################################################################",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#.........................K........................................................................#",
    "#........................###.......................................................................#",
    "#.......................#####....................F.......................K.........................#",
    "#.........>>>>.........#######..................###.....................###........................#",
    "#........######.......#########........................................#####...................E...#",
    "#......##########....###########........^^^...........................#######........<<<<.....###..#",
    "#..P..############..#############......#####.....S..S..S....^^^^^....#########......######...#####.#",
    "#################################LLLLLL#################LLLLLLLLL###################################",
    "#################################LLLLLL#################LLLLLLLLL###################################",
    "#################################LLLLLL#################LLLLLLLLL###################################",
    "#################################LLLLLL#################LLLLLLLLL###################################",
    "#################################LLLLLL#################LLLLLLLLL###################################",
    "#################################LLLLLL#################LLLLLLLLL###################################"
  ],
  // LEVEL 8: Sentient Security
  [
    "####################################################################################################",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#..................................................................................................#",
    "#.............................K....................................................................#",
    "#............................###...................................................................#",
    "#..........^^^^............#####.........F.......................K.................................#",
    "#........########.........#######.......###.....................###.........F..................E...#",
    "#......############......#########.............................#####.......###................###..#",
    "#....################...###########...........................#######......#####.............#####.#",
    "#..P.#################..###########..^^^..^^^..^^^..^^^..^^^..#########....#######..^^^.....#######.#",
    "################################################################:///////////////////////////////////",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################",
    "####################################################################################################"
  ],
  // LEVEL 9: Boss Arena 3 (The Singularity Engine)
  [
    "##############################",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#............................#",
    "#...P........................#",
    "##############################",
    "##############################",
    "##############################",
    "##############################"
  ],
  // LEVEL 10: Ascendance
  [
    "####################################################################################################",
    "#..................................................................................................#",
    "#...........................vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv..............................#",
    "#..........................###########################################.............................#",
    "#..................K.........................................................F.....................#",
    "#.................###.......................................................###....................#",
    "#................#####.........F...........................K...............#####...................#",
    "#.....>>>>......#######.......###..........................###.............#######...............E.#",
    "#....######....#########..................................#####...........#########.............###.#",
    "#...########..###########...........U...........D........#######.........###########...........#####.#",
    "#P.#########..###########..^^^^..^^^^^^^..^^^^^^^^^..^^^^#########..^^..#############..^^^^..#######.#",
    "###########LL###########LL#######################################LL####LL###########LL####LL########",
    "###########LL###########LL#######################################LL####LL###########LL####LL########",
    "###########LL###########LL#######################################LL####LL###########LL####LL########",
    "###########LL###########LL#######################################LL####LL###########LL####LL########",
    "###########LL###########LL#######################################LL####LL###########LL####LL########",
    "###########LL###########LL#######################################LL####LL###########LL####LL########"
  ]
];

// Correct padding alignment for Level 6 & 8 maps
LEVEL_MAPS[5][13] = "##############################";
LEVEL_MAPS[7][11] = "####################################################################################################";

// --- Game Engine Class ---
class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    
    // Screens
    this.screens = {
      start: document.getElementById('start-screen'),
      levelSelect: document.getElementById('level-select-screen'),
      pause: document.getElementById('pause-screen'),
      gameOver: document.getElementById('game-over-screen'),
      victory: document.getElementById('victory-screen')
    };

    // States
    this.state = 'START';
    this.currentLevelIndex = 0;
    this.unlockedLevels = parseInt(localStorage.getItem('redball_unlocked_level') || '1');
    
    this.deaths = 0;
    this.totalDeaths = 0;
    this.startTime = 0;
    this.elapsedTime = 0;
    
    // Physics entities
    this.player = {
      x: 0,
      y: 0,
      radius: 14,
      vx: 0,
      vy: 0,
      angle: 0,
      speed: 0.35,
      maxSpeed: 6.5,
      friction: 0.9,
      gravity: 0.48,
      jumpForce: -10.5,
      grounded: false,
      lives: 3
    };

    this.checkpoint = { x: 0, y: 0 };
    this.camera = { x: 0, y: 0 };
    
    // Level Map specifics
    this.levelMap = [];
    this.levelWidth = 0;
    this.levelHeight = 0;
    this.keysCollected = 0;
    this.totalKeys = 0;
    
    // Arrays for dynamic entities
    this.particles = [];
    this.movingPlatforms = [];
    this.sentinels = [];
    this.lasers = [];
    this.boulders = [];
    this.boss = null;
    this.bossArenaButton = null;

    // Controls
    this.keys = {};
    
    // Setup inputs and UI
    this.setupInputs();
    this.setupUI();
    this.renderLevelSelect();
  }

  // --- Input Bindings ---
  setupInputs() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;

      if (e.code === 'Escape' && this.state === 'PLAYING') {
        this.pauseGame();
      }
      if (e.code === 'KeyR' && this.state === 'PLAYING') {
        this.resetPlayer(true); // Restart level
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // Handle audio toggle button click
    const audioBtn = document.getElementById('audio-toggle');
    audioBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      audioBtn.classList.toggle('muted', audio.muted);
      audio.init();
    });
  }

  // --- UI Screen Management ---
  showScreen(screenName) {
    Object.values(this.screens).forEach(screen => screen.classList.remove('active'));
    if (this.screens[screenName]) {
      this.screens[screenName].classList.add('active');
    }
  }

  setupUI() {
    // Menu buttons
    document.getElementById('btn-start').addEventListener('click', () => {
      this.startLevel(0);
    });

    document.getElementById('btn-level-select').addEventListener('click', () => {
      this.state = 'LEVELSELECT';
      this.renderLevelSelect();
      this.showScreen('levelSelect');
    });

    document.getElementById('btn-level-back').addEventListener('click', () => {
      this.state = 'START';
      this.showScreen('start');
    });

    // Pause buttons
    document.getElementById('btn-resume').addEventListener('click', () => {
      this.resumeGame();
    });

    document.getElementById('btn-restart-level').addEventListener('click', () => {
      this.resumeGame();
      this.resetPlayer(true);
    });

    document.getElementById('btn-pause-menu').addEventListener('click', () => {
      this.state = 'START';
      this.showScreen('start');
    });

    // Game Over buttons
    document.getElementById('btn-retry').addEventListener('click', () => {
      this.resumeGame();
      this.player.lives = 3;
      this.resetPlayer(true);
    });

    document.getElementById('btn-gameover-menu').addEventListener('click', () => {
      this.state = 'START';
      this.showScreen('start');
    });

    // Victory button
    document.getElementById('btn-victory-menu').addEventListener('click', () => {
      this.state = 'START';
      this.showScreen('start');
    });
  }

  renderLevelSelect() {
    const container = document.getElementById('level-grid-container');
    container.innerHTML = '';
    
    for (let i = 0; i < LEVEL_MAPS.length; i++) {
      const card = document.createElement('div');
      const isUnlocked = (i + 1) <= this.unlockedLevels;
      const isBoss = (i + 1) % 3 === 0;

      card.className = `level-card ${isUnlocked ? 'unlocked' : 'locked'} ${isBoss ? 'boss' : ''}`;
      card.innerHTML = `<span class="level-num">${i + 1}</span>`;
      
      if (isUnlocked) {
        card.addEventListener('click', () => {
          this.startLevel(i);
        });
      }
      container.appendChild(card);
    }
  }

  // --- Game Lifecycle States ---
  pauseGame() {
    this.state = 'PAUSED';
    this.showScreen('pause');
  }

  resumeGame() {
    this.state = 'PLAYING';
    this.showScreen('');
    audio.init();
  }

  startLevel(index) {
    this.currentLevelIndex = index;
    this.state = 'PLAYING';
    this.showScreen('');
    
    if (index === 0) {
      this.deaths = 0;
      this.totalDeaths = 0;
      this.startTime = Date.now();
    }
    
    this.loadMap(LEVEL_MAPS[index]);
    audio.init();
    audio.play('win'); // Warm opening sound
  }

  // --- Map Parsing & Loading ---
  loadMap(mapData) {
    this.levelMap = [];
    this.movingPlatforms = [];
    this.sentinels = [];
    this.lasers = [];
    this.boulders = [];
    this.particles = [];
    this.keysCollected = 0;
    this.totalKeys = 0;
    this.boss = null;
    this.bossArenaButton = null;
    
    // Check gravity configuration (always default downwards initially)
    this.player.gravity = Math.abs(this.player.gravity);

    // Height of level (number of rows)
    const rows = mapData.length;
    // Width of level (number of columns)
    const cols = mapData[0].length;
    
    this.levelWidth = cols * TILE_SIZE;
    this.levelHeight = rows * TILE_SIZE;

    // Deep copy grid map representation and scan elements
    for (let r = 0; r < rows; r++) {
      this.levelMap[r] = [];
      for (let c = 0; c < cols; c++) {
        let char = mapData[r][c];

        if (char === 'P') {
          // Player Start Coordinates
          this.checkpoint.x = c * TILE_SIZE + TILE_SIZE / 2;
          this.checkpoint.y = r * TILE_SIZE + TILE_SIZE / 2;
          this.levelMap[r][c] = '.';
        } else {
          this.levelMap[r][c] = char;
          if (char === 'K') this.totalKeys++;
        }
      }
    }

    // Reset Player coordinates
    this.player.lives = 3;
    this.resetPlayer(false);

    // Setup custom level entities/hazards dynamically depending on level configuration
    this.spawnLevelEntities();
    this.updateHUD();
  }

  spawnLevelEntities() {
    const isBossFight = (this.currentLevelIndex + 1) % 3 === 0;

    if (isBossFight) {
      // Hide standard level indicators, activate boss health overlay
      document.getElementById('boss-bar-container').style.display = 'flex';
      
      const bossType = this.currentLevelIndex + 1;
      if (bossType === 3) {
        document.getElementById('boss-name').textContent = "Overseer Core";
        this.boss = {
          type: 1, // Overseer core
          x: 750,
          y: 200,
          radius: 40,
          health: 3,
          maxHealth: 3,
          shootCooldown: 120,
          stateTime: 0,
          flashTime: 0
        };
        // Add stomping trigger button for rockets
        this.bossArenaButton = {
          x: 350,
          y: CANVAS_HEIGHT - 32 - 12,
          width: 48,
          height: 12,
          pressed: false,
          cooldown: 0
        };
      } else if (bossType === 6) {
        document.getElementById('boss-name').textContent = "Piston Titan";
        this.boss = {
          type: 2, // Heavy Crusher
          x: CANVAS_WIDTH / 2 - 45,
          y: 100,
          width: 90,
          height: 80,
          vy: 0,
          health: 3,
          maxHealth: 3,
          state: 'HOVER', // HOVER, CHARGE, CRUSH, RECOVER
          stateTimer: 100,
          flashTime: 0,
          targetX: 0
        };
      } else if (bossType === 9) {
        document.getElementById('boss-name').textContent = "Singularity Generator";
        this.boss = {
          type: 3, // Singularity engine
          x: CANVAS_WIDTH / 2,
          y: CANVAS_HEIGHT / 2 - 40,
          radius: 45,
          health: 1,
          maxHealth: 1,
          shieldUp: true,
          angle: 0,
          pulseTimer: 0,
          flashTime: 0,
          generators: [
            { x: 180, y: 150, radius: 15, alive: true },
            { x: 780, y: 150, radius: 15, alive: true },
            { x: 480, y: 400, radius: 15, alive: true }
          ]
        };
      }
    } else {
      document.getElementById('boss-bar-container').style.display = 'none';
    }

    // Procedural generation of obstacles based on Level complexity
    if (this.currentLevelIndex === 1) { // Level 2
      this.movingPlatforms.push({
        x: 1000, y: 350, width: 90, height: 16,
        vx: 2.2, vy: 0, minX: 950, maxX: 1300, minY: 0, maxY: 0
      });
      this.movingPlatforms.push({
        x: 1600, y: 250, width: 80, height: 16,
        vx: 0, vy: 2.0, minX: 0, maxX: 0, minY: 150, maxY: 420
      });
    }

    if (this.currentLevelIndex === 4) { // Level 5
      this.lasers.push({ x1: 520, y1: 0, x2: 520, y2: 300, state: true, timer: 0, type: 'blink' });
      this.lasers.push({ x1: 2200, y1: 0, x2: 2200, y2: 300, state: true, timer: 90, type: 'blink' });
      
      this.movingPlatforms.push({
        x: 1000, y: 200, width: 80, height: 16,
        vx: 0, vy: 2.5, minX: 0, maxX: 0, minY: 100, maxY: 380
      });
    }

    if (this.currentLevelIndex === 7) { // Level 8
      this.sentinels.push({ x: 450, y: 200, vx: 2, minX: 350, maxX: 750, shootTimer: 0 });
      this.sentinels.push({ x: 1200, y: 180, vx: -2.5, minX: 1000, maxX: 1500, shootTimer: 45 });
      this.sentinels.push({ x: 2200, y: 250, vx: 3.5, minX: 2000, maxX: 2600, shootTimer: 90 });
    }

    if (this.currentLevelIndex === 9) { // Level 10
      this.sentinels.push({ x: 600, y: 150, vx: 2.5, minX: 450, maxX: 800, shootTimer: 0 });
      this.sentinels.push({ x: 1600, y: 150, vx: 3.0, minX: 1300, maxX: 1900, shootTimer: 60 });
      
      this.lasers.push({ x1: 950, y1: 0, x2: 950, y2: 400, state: true, timer: 0, type: 'blink' });
      this.lasers.push({ x1: 2200, y1: 0, x2: 2200, y2: 400, state: true, timer: 60, type: 'blink' });

      this.movingPlatforms.push({
        x: 1400, y: 350, width: 80, height: 16,
        vx: 3, vy: 0, minX: 1200, maxX: 1700, minY: 0, maxY: 0
      });
    }
  }

  resetPlayer(softReset) {
    if (softReset) {
      this.deaths++;
      this.totalDeaths++;
      audio.play('death');
      this.spawnExplosion(this.player.x, this.player.y, '#ff2d55', 40);
    }
    
    this.player.x = this.checkpoint.x;
    this.player.y = this.checkpoint.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.angle = 0;
    this.player.grounded = false;
    
    // Recalculate camera position instantly
    this.camera.x = this.player.x - CANVAS_WIDTH / 2;
    this.camera.x = Math.max(0, Math.min(this.levelWidth - CANVAS_WIDTH, this.camera.x));
    
    this.updateHUD();
  }

  // --- Dynamic Particle Generation ---
  spawnExplosion(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: color,
        size: Math.random() * 5 + 2,
        life: 1.0,
        decay: Math.random() * 0.03 + 0.015
      });
    }
  }

  spawnTrail(x, y, color) {
    this.particles.push({
      x: x,
      y: y,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      color: color,
      size: Math.random() * 3 + 1,
      life: 0.6,
      decay: 0.04
    });
  }

  // --- Collision Detection Utilities ---
  getTile(r, c) {
    if (r < 0 || r >= this.levelMap.length || c < 0 || c >= this.levelMap[0].length) {
      return '#'; // Off-screen behaves as solid wall
    }
    return this.levelMap[r][c];
  }

  isSolid(tile) {
    return tile === '#' || tile === 'G';
  }

  // --- Core Game Updates (Loop Mechanics) ---
  update() {
    if (this.state !== 'PLAYING') return;

    this.updatePlayerPhysics();
    this.updateEntities();
    this.updateParticles();
    this.cameraChase();
  }

  updatePlayerPhysics() {
    const p = this.player;

    // Movement controls
    let moveForce = 0;
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
      moveForce = -p.speed;
    } else if (this.keys['ArrowRight'] || this.keys['KeyD']) {
      moveForce = p.speed;
    }

    // Apply speed forces
    p.vx += moveForce;
    p.vx *= p.friction;

    // Handle wind zones in Level 7 (pushes player left)
    if (this.currentLevelIndex === 6 && p.x > 800 && p.x < 1800) {
      p.vx -= 0.15; // Wind blowing left
      if (Math.random() < 0.3) {
        this.particles.push({
          x: p.x + CANVAS_WIDTH/2 + Math.random()*200,
          y: Math.random() * CANVAS_HEIGHT,
          vx: -5 - Math.random() * 3,
          vy: 0,
          color: 'rgba(0, 240, 255, 0.2)',
          size: Math.random() * 2 + 1,
          life: 1.0,
          decay: 0.02
        });
      }
    }

    // Gravity calculation
    p.vy += p.gravity;

    // Jump mechanic
    const isJumping = this.keys['Space'] || this.keys['ArrowUp'] || this.keys['KeyW'];
    if (isJumping && p.grounded) {
      p.vy = p.jumpForce;
      p.grounded = false;
      audio.play('jump');
      this.spawnExplosion(p.x, p.y + (p.gravity > 0 ? 14 : -14), '#00f0ff', 8);
    }

    // Visual roll rotation
    p.angle += p.vx * 0.05;

    // Sub-stepping movement to avoid wall clipping at high velocity
    p.grounded = false;
    const steps = 3;
    
    for (let step = 0; step < steps; step++) {
      p.x += p.vx / steps;
      this.resolveCollisions('horizontal');

      p.y += p.vy / steps;
      this.resolveCollisions('vertical');
    }

    // Trigger actions (Spikes, Keys, Portals, Springs)
    this.checkTriggerCollisions();

    // Check bottom death zone (falling off the screen)
    if (p.y > this.levelHeight + 100 || p.y < -100) {
      this.handlePlayerDeath();
    }
  }

  resolveCollisions(axis) {
    const p = this.player;
    
    let minC = Math.floor((p.x - p.radius) / TILE_SIZE);
    let maxC = Math.floor((p.x + p.radius) / TILE_SIZE);
    let minR = Math.floor((p.y - p.radius) / TILE_SIZE);
    let maxR = Math.floor((p.y + p.radius) / TILE_SIZE);

    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        let tile = this.getTile(r, c);
        
        if (this.isSolid(tile)) {
          let tileX = c * TILE_SIZE;
          let tileY = r * TILE_SIZE;

          let closestX = Math.max(tileX, Math.min(p.x, tileX + TILE_SIZE));
          let closestY = Math.max(tileY, Math.min(p.y, tileY + TILE_SIZE));

          let distX = p.x - closestX;
          let distY = p.y - closestY;
          let distSq = distX * distX + distY * distY;

          if (distSq < p.radius * p.radius) {
            let dist = Math.sqrt(distSq);
            let overlap = p.radius - dist;

            if (dist === 0) {
              if (axis === 'horizontal') {
                p.x -= p.radius;
                p.vx = 0;
              } else {
                p.y -= p.radius * Math.sign(p.gravity);
                p.vy = 0;
              }
              continue;
            }

            let nx = distX / dist;
            let ny = distY / dist;

            if (axis === 'horizontal') {
              p.x += nx * overlap;
              p.vx = 0;
            } else {
              p.y += ny * overlap;
              p.vy = 0;

              if (p.gravity > 0 && ny < -0.7) {
                p.grounded = true;
              } else if (p.gravity < 0 && ny > 0.7) {
                p.grounded = true;
              }
            }
          }
        }
      }
    }
  }

  checkTriggerCollisions() {
    const p = this.player;
    
    let minC = Math.floor((p.x - p.radius) / TILE_SIZE);
    let maxC = Math.floor((p.x + p.radius) / TILE_SIZE);
    let minR = Math.floor((p.y - p.radius) / TILE_SIZE);
    let maxR = Math.floor((p.y + p.radius) / TILE_SIZE);

    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        let tile = this.getTile(r, c);
        let tileX = c * TILE_SIZE;
        let tileY = r * TILE_SIZE;

        let closestX = Math.max(tileX, Math.min(p.x, tileX + TILE_SIZE));
        let closestY = Math.max(tileY, Math.min(p.y, tileY + TILE_SIZE));
        let distSq = (p.x - closestX)**2 + (p.y - closestY)**2;

        if (distSq < p.radius * p.radius) {
          this.handleTrigger(tile, r, c);
        }
      }
    }
  }

  handleTrigger(tile, r, c) {
    const p = this.player;

    switch (tile) {
      case '^':
      case 'v':
      case 'L':
        this.handlePlayerDeath();
        break;

      case 'S':
        audio.play('bounce');
        p.vy = p.gravity > 0 ? -16 : 16;
        p.grounded = false;
        this.spawnExplosion(c * TILE_SIZE + 16, r * TILE_SIZE + 16, '#39ff14', 10);
        break;

      case 'F':
        if (this.checkpoint.x !== c * TILE_SIZE + 16 || this.checkpoint.y !== r * TILE_SIZE + 16) {
          this.checkpoint.x = c * TILE_SIZE + 16;
          this.checkpoint.y = r * TILE_SIZE + 16;
          audio.play('checkpoint');
          this.spawnExplosion(this.checkpoint.x, this.checkpoint.y, '#39ff14', 15);
        }
        break;

      case 'K':
        this.levelMap[r][c] = '.';
        this.keysCollected++;
        audio.play('key');
        this.spawnExplosion(c * TILE_SIZE + 16, r * TILE_SIZE + 16, '#ffdf00', 12);
        
        if (this.keysCollected >= this.totalKeys) {
          this.openLevelGates();
        }
        break;

      case 'E':
        if (this.keysCollected >= this.totalKeys) {
          this.advanceLevel();
        }
        break;

      case 'U':
        if (p.gravity > 0) {
          p.gravity = -Math.abs(p.gravity);
          p.jumpForce = Math.abs(p.jumpForce);
          audio.play('gravity');
          this.spawnExplosion(p.x, p.y, '#bd00ff', 15);
        }
        break;

      case 'D':
        if (p.gravity < 0) {
          p.gravity = Math.abs(p.gravity);
          p.jumpForce = -Math.abs(p.jumpForce);
          audio.play('gravity');
          this.spawnExplosion(p.x, p.y, '#bd00ff', 15);
        }
        break;

      case '>':
        p.vx = 13.5;
        audio.play('boost');
        this.spawnTrail(p.x, p.y, '#00f0ff');
        break;

      case '<':
        p.vx = -13.5;
        audio.play('boost');
        this.spawnTrail(p.x, p.y, '#00f0ff');
        break;
    }
  }

  openLevelGates() {
    audio.play('win');
    for (let r = 0; r < this.levelMap.length; r++) {
      for (let c = 0; c < this.levelMap[r].length; c++) {
        if (this.levelMap[r][c] === 'G') {
          this.levelMap[r][c] = '.';
          this.spawnExplosion(c * TILE_SIZE + 16, r * TILE_SIZE + 16, '#bd00ff', 10);
        }
      }
    }
  }

  handlePlayerDeath() {
    this.player.lives--;
    this.updateHUD();

    if (this.player.lives > 0) {
      this.resetPlayer(true);
    } else {
      this.state = 'GAMEOVER';
      audio.play('explosion');
      this.showScreen('gameOver');
    }
  }

  advanceLevel() {
    audio.play('win');
    this.currentLevelIndex++;

    if (this.currentLevelIndex < LEVEL_MAPS.length) {
      if (this.currentLevelIndex + 1 > this.unlockedLevels) {
        this.unlockedLevels = this.currentLevelIndex + 1;
        localStorage.setItem('redball_unlocked_level', this.unlockedLevels);
      }
      this.startLevel(this.currentLevelIndex);
    } else {
      this.state = 'VICTORY';
      this.elapsedTime = Math.floor((Date.now() - this.startTime) / 1000);
      
      document.getElementById('victory-time').textContent = `${this.elapsedTime}s`;
      document.getElementById('victory-deaths').textContent = this.totalDeaths;
      
      this.showScreen('victory');
      document.getElementById('boss-bar-container').style.display = 'none';
    }
  }

  // --- Dynamic Elements Updaters ---
  updateEntities() {
    const p = this.player;

    // 1. Moving Platforms
    this.movingPlatforms.forEach(plat => {
      plat.x += plat.vx;
      plat.y += plat.vy;

      if (plat.vx !== 0 && (plat.x < plat.minX || plat.x > plat.maxX)) {
        plat.vx = -plat.vx;
      }
      if (plat.vy !== 0 && (plat.y < plat.minY || plat.y > plat.maxY)) {
        plat.vy = -plat.vy;
      }

      let closestX = Math.max(plat.x, Math.min(p.x, plat.x + plat.width));
      let closestY = Math.max(plat.y, Math.min(p.y, plat.y + plat.height));
      let distSq = (p.x - closestX)**2 + (p.y - closestY)**2;

      if (distSq < p.radius * p.radius) {
        if (p.y < plat.y && p.vy >= 0) {
          p.y = plat.y - p.radius;
          p.vy = 0;
          p.grounded = true;
          p.x += plat.vx;
        }
      }
    });

    // 2. Sentinel Drones & their Projectiles
    this.sentinels.forEach(s => {
      s.x += s.vx;
      if (s.x < s.minX || s.x > s.maxX) {
        s.vx = -s.vx;
      }

      s.shootTimer++;
      if (s.shootTimer >= 100) {
        s.shootTimer = 0;
        audio.play('laser');
        this.lasers.push({
          x: s.x,
          y: s.y + 10,
          vx: 0,
          vy: 4.5,
          color: '#ff2d55'
        });
      }

      let dist = Math.hypot(p.x - s.x, p.y - s.y);
      if (dist < p.radius + 15) {
        this.handlePlayerDeath();
      }
    });

    // Blinking stationary laser walls and rolling shockwaves
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      let las = this.lasers[i];
      if (las.type === 'blink') {
        las.timer++;
        if (las.timer >= 120) {
          las.timer = 0;
          las.state = !las.state;
          if (las.state) audio.play('laser');
        }

        if (las.state) {
          if (p.x > las.x1 - 6 && p.x < las.x1 + 6 && p.y > las.y1 && p.y < las.y2) {
            this.handlePlayerDeath();
          }
        }
      } else if (!las.isRing) {
        // Dynamic projectiles / Shockwaves
        las.x += las.vx || 0;
        las.y += las.vy || 0;
        
        let dist = Math.hypot(p.x - las.x, p.y - las.y);
        if (dist < p.radius + (las.radius || 4)) {
          this.handlePlayerDeath();
        }

        // Clean off-screen elements
        if (las.y > this.levelHeight + 10 || las.x < 0 || las.x > this.levelWidth) {
          this.lasers.splice(i, 1);
        }
      }
    }

    // 3. Boss Fights Controllers
    if (this.boss) {
      this.updateBoss();
    }
  }

  updateBoss() {
    const b = this.boss;
    const p = this.player;

    if (b.flashTime > 0) b.flashTime--;

    const healthPercent = (b.health / b.maxHealth) * 100;
    document.getElementById('boss-health-bar').style.width = `${healthPercent}%`;

    // Boss Type 1: The Grid Overseer (Level 3)
    if (b.type === 1) {
      b.stateTime++;
      b.y = 220 + Math.sin(b.stateTime * 0.03) * 60;

      if (b.shootCooldown > 0) b.shootCooldown--;
      else {
        b.shootCooldown = 150 - (3 - b.health) * 30;
        audio.play('laser');
        
        this.lasers.push({
          x: b.x,
          y: b.y,
          radius: 10,
          maxRadius: 350,
          growthRate: 3.5,
          color: '#ff2d55',
          isRing: true
        });
      }

      // Custom Ring collision
      for (let i = this.lasers.length - 1; i >= 0; i--) {
        let ring = this.lasers[i];
        if (ring.isRing) {
          ring.radius += ring.growthRate;
          
          let dist = Math.hypot(p.x - ring.x, p.y - ring.y);
          if (Math.abs(dist - ring.radius) < p.radius && ring.radius < ring.maxRadius) {
            this.handlePlayerDeath();
          }

          if (ring.radius >= ring.maxRadius) {
            this.lasers.splice(i, 1);
          }
        }
      }

      // Boss stomp button logic
      const btn = this.bossArenaButton;
      if (btn.cooldown > 0) btn.cooldown--;

      let closestX = Math.max(btn.x, Math.min(p.x, btn.x + btn.width));
      let closestY = Math.max(btn.y, Math.min(p.y, btn.y + btn.height));
      let distSq = (p.x - closestX)**2 + (p.y - closestY)**2;

      if (distSq < p.radius * p.radius && p.vy > 0 && !btn.pressed && btn.cooldown === 0) {
        btn.pressed = true;
        btn.cooldown = 180;
        audio.play('boost');

        this.boulders.push({
          x: btn.x + btn.width / 2,
          y: btn.y - 10,
          vx: 0,
          vy: -6,
          targetY: b.y,
          state: 'LAUNCH',
          color: '#ffdf00'
        });
      }

      if (btn.pressed && btn.cooldown < 100) {
        btn.pressed = false;
      }

      // Update rockets targeting Boss
      for (let i = this.boulders.length - 1; i >= 0; i--) {
        let rock = this.boulders[i];
        if (rock.state === 'LAUNCH') {
          rock.y += rock.vy;
          if (rock.y < 120) {
            rock.state = 'CHASE';
          }
        } else if (rock.state === 'CHASE') {
          let dx = b.x - rock.x;
          let dy = b.y - rock.y;
          let dist = Math.hypot(dx, dy);

          rock.vx = (dx / dist) * 7.5;
          rock.vy = (dy / dist) * 7.5;

          rock.x += rock.vx;
          rock.y += rock.vy;

          if (dist < b.radius + 10) {
            this.boulders.splice(i, 1);
            this.damageBoss(1);
          }
        }
      }

      if (Math.hypot(p.x - b.x, p.y - b.y) < p.radius + b.radius) {
        this.handlePlayerDeath();
      }
    }

    // Boss Type 2: Piston Titan (Level 6)
    else if (b.type === 2) {
      b.stateTimer--;

      if (b.state === 'HOVER') {
        let dx = p.x - (b.x + b.width / 2);
        b.x += Math.sign(dx) * 2.2;
        b.y = 100 + Math.sin(Date.now() * 0.005) * 15;

        if (b.stateTimer <= 0) {
          b.state = 'CHARGE';
          b.stateTimer = 45;
          audio.play('laser');
        }
      } else if (b.state === 'CHARGE') {
        b.flashTime = 2;
        if (b.stateTimer <= 0) {
          b.state = 'CRUSH';
          b.vy = 10.5;
        }
      } else if (b.state === 'CRUSH') {
        b.y += b.vy;
        
        if (b.y >= CANVAS_HEIGHT - b.height - 32) {
          b.y = CANVAS_HEIGHT - b.height - 32;
          b.state = 'RECOVER';
          b.stateTimer = 90;
          audio.play('explosion');

          this.spawnExplosion(b.x + b.width/2, b.y + b.height, '#ff2d55', 20);

          this.lasers.push({ x: b.x - 30, y: CANVAS_HEIGHT - 40, vx: -5, vy: 0, radius: 8 });
          this.lasers.push({ x: b.x + b.width + 30, y: CANVAS_HEIGHT - 40, vx: 5, vy: 0, radius: 8 });

          if (p.grounded && p.y > CANVAS_HEIGHT - 60) {
            this.handlePlayerDeath();
          }
        }
      } else if (b.state === 'RECOVER') {
        if (b.stateTimer <= 0) {
          b.state = 'HOVER';
          b.stateTimer = 110 - (3 - b.health) * 20;
        }
      }

      // Stomp Boss vulnerable Red Core
      let distY = p.y - b.y;

      if (p.x > b.x - 5 && p.x < b.x + b.width + 5) {
        if (distY < 12 && distY > -10 && p.vy > 0 && b.state === 'RECOVER') {
          p.vy = -9.5;
          audio.play('bounce');
          this.damageBoss(1);
          b.state = 'HOVER';
          b.stateTimer = 60;
        }
      }

      if (p.x > b.x - 10 && p.x < b.x + b.width + 10 && p.y > b.y && p.y < b.y + b.height + 10) {
        if (!(b.state === 'RECOVER' && p.vy > 0 && p.y < b.y + 12)) {
          this.handlePlayerDeath();
        }
      }
    }

    // Boss Type 3: Singularity Generator (Level 9)
    else if (b.type === 3) {
      b.angle += 0.02;
      b.pulseTimer++;

      let dx = b.x - p.x;
      let dy = b.y - p.y;
      let dist = Math.hypot(dx, dy);
      
      let pullStrength = 1.3 - (dist / 400);
      pullStrength = Math.max(0.1, Math.min(1.8, pullStrength));

      p.vx += (dx / dist) * pullStrength * 0.28;
      p.vy += (dy / dist) * pullStrength * 0.28;

      if (b.pulseTimer % 180 === 0) {
        audio.play('laser');
      }
      
      let beamAngle1 = b.angle;
      let beamAngle2 = b.angle + Math.PI;
      let bLength = 400;
      
      if (b.shieldUp) {
        [beamAngle1, beamAngle2].forEach(ang => {
          let lx = Math.cos(ang);
          let ly = Math.sin(ang);
          
          let proj = dx * lx + dy * ly;
          if (proj > 0 && proj < bLength) {
            let px = b.x - lx * proj;
            let py = b.y - ly * proj;
            let dSq = (p.x - px)**2 + (p.y - py)**2;
            if (dSq < p.radius * p.radius) {
              this.handlePlayerDeath();
            }
          }
        });
      }

      let activeGeneratorsCount = 0;
      b.generators.forEach(g => {
        if (g.alive) {
          activeGeneratorsCount++;
          
          let d = Math.hypot(p.x - g.x, p.y - g.y);
          if (d < p.radius + g.radius) {
            g.alive = false;
            audio.play('explosion');
            this.spawnExplosion(g.x, g.y, '#00f0ff', 15);
          }
        }
      });

      if (activeGeneratorsCount === 0 && b.shieldUp) {
        b.shieldUp = false;
        audio.play('win');
        this.spawnExplosion(b.x, b.y, '#bd00ff', 25);
      }

      if (dist < p.radius + b.radius) {
        if (!b.shieldUp) {
          this.damageBoss(1);
        } else {
          this.handlePlayerDeath();
        }
      }
    }
  }

  damageBoss(amount) {
    const b = this.boss;
    b.health -= amount;
    b.flashTime = 12;
    audio.play('boss_hurt');
    this.spawnExplosion(b.x + (b.width ? b.width/2 : 0), b.y + (b.height ? b.height/2 : 0), '#ffdf00', 25);

    if (b.health <= 0) {
      audio.play('explosion');
      this.spawnExplosion(b.x + (b.width ? b.width/2 : 0), b.y + (b.height ? b.height/2 : 0), '#bd00ff', 60);
      
      this.boss = null;
      document.getElementById('boss-bar-container').style.display = 'none';

      // Spawn Exit Portal at fixed coordinates inside the arena
      this.levelMap[8][18] = 'E';
      this.openLevelGates();
    }
  }

  updateParticles() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let part = this.particles[i];
      part.x += part.vx;
      part.y += part.vy;
      part.life -= part.decay;

      if (part.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  cameraChase() {
    let targetCamX = this.player.x - CANVAS_WIDTH / 2;
    this.camera.x += (targetCamX - this.camera.x) * 0.08;
    this.camera.x = Math.max(0, Math.min(this.levelWidth - CANVAS_WIDTH, this.camera.x));
    this.camera.y = 0;
  }

  updateHUD() {
    document.getElementById('current-level-val').textContent = `${this.currentLevelIndex + 1}/10`;
    document.getElementById('death-count-val').textContent = this.deaths;

    const container = document.getElementById('lives-container');
    container.innerHTML = '';
    
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement('span');
      heart.className = `heart ${i >= this.player.lives ? 'lost' : ''}`;
      heart.textContent = '❤';
      container.appendChild(heart);
    }
  }

  // --- Rendering Functions ---
  draw() {
    this.ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    this.ctx.save();
    this.ctx.translate(-this.camera.x, -this.camera.y);

    this.drawGridBackground();
    this.drawMap();
    this.drawEntities();
    this.drawParticles();
    this.drawPlayer();

    this.ctx.restore();
  }

  drawGridBackground() {
    this.ctx.strokeStyle = 'rgba(189, 0, 255, 0.04)';
    this.ctx.lineWidth = 1.0;
    
    const startX = Math.floor(this.camera.x / 40) * 40;
    const endX = startX + CANVAS_WIDTH + 40;

    for (let x = startX; x < endX; x += 40) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.levelHeight);
      this.ctx.stroke();
    }
  }

  drawMap() {
    const startC = Math.floor(this.camera.x / TILE_SIZE);
    const endC = Math.ceil((this.camera.x + CANVAS_WIDTH) / TILE_SIZE);

    for (let r = 0; r < this.levelMap.length; r++) {
      for (let c = startC; c <= endC; c++) {
        let tile = this.getTile(r, c);
        if (tile === '.') continue;

        let tx = c * TILE_SIZE;
        let ty = r * TILE_SIZE;

        switch (tile) {
          case '#':
            this.ctx.fillStyle = '#0a091c';
            this.ctx.strokeStyle = '#00f0ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.fillRect(tx + 2, ty + 2, TILE_SIZE - 4, TILE_SIZE - 4);
            this.ctx.strokeRect(tx + 2, ty + 2, TILE_SIZE - 4, TILE_SIZE - 4);
            break;

          case 'G':
            this.ctx.fillStyle = 'rgba(189, 0, 255, 0.15)';
            this.ctx.strokeStyle = '#bd00ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.fillRect(tx + 3, ty + 3, TILE_SIZE - 6, TILE_SIZE - 6);
            this.ctx.strokeRect(tx + 3, ty + 3, TILE_SIZE - 6, TILE_SIZE - 6);
            
            this.ctx.strokeStyle = '#bd00ff';
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 8, ty + 8);
            this.ctx.lineTo(tx + TILE_SIZE - 8, ty + TILE_SIZE - 8);
            this.ctx.moveTo(tx + TILE_SIZE - 8, ty + 8);
            this.ctx.lineTo(tx + 8, ty + TILE_SIZE - 8);
            this.ctx.stroke();
            break;

          case '^':
            this.ctx.fillStyle = '#140c1e';
            this.ctx.strokeStyle = '#ff2d55';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 16, ty + 3);
            this.ctx.lineTo(tx + 2, ty + TILE_SIZE - 2);
            this.ctx.lineTo(tx + TILE_SIZE - 2, ty + TILE_SIZE - 2);
            this.ctx.closePath();
            this.ctx.fill();
            this.ctx.stroke();
            break;

          case 'v':
            this.ctx.fillStyle = '#140c1e';
            this.ctx.strokeStyle = '#ff2d55';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 16, ty + TILE_SIZE - 3);
            this.ctx.lineTo(tx + 2, ty + 2);
            this.ctx.lineTo(tx + TILE_SIZE - 2, ty + 2);
            this.ctx.closePath();
            this.ctx.fill();
            this.ctx.stroke();
            break;

          case 'S':
            this.ctx.fillStyle = '#061c0d';
            this.ctx.strokeStyle = '#39ff14';
            this.ctx.lineWidth = 2.0;
            this.ctx.fillRect(tx + 4, ty + TILE_SIZE - 12, TILE_SIZE - 8, 10);
            this.ctx.strokeRect(tx + 4, ty + TILE_SIZE - 12, TILE_SIZE - 8, 10);
            
            this.ctx.strokeStyle = '#39ff14';
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 8, ty + TILE_SIZE - 2);
            this.ctx.lineTo(tx + 16, ty + TILE_SIZE - 6);
            this.ctx.lineTo(tx + 24, ty + TILE_SIZE - 2);
            this.ctx.stroke();
            break;

          case 'F':
            const active = (this.checkpoint.x === tx + 16 && this.checkpoint.y === ty + 16);
            
            this.ctx.strokeStyle = active ? '#39ff14' : 'rgba(255,255,255,0.2)';
            this.ctx.lineWidth = 3.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 8, ty + TILE_SIZE - 2);
            this.ctx.lineTo(tx + 8, ty + 4);
            this.ctx.stroke();

            this.ctx.fillStyle = active ? '#39ff14' : '#bd00ff';
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 8, ty + 4);
            this.ctx.lineTo(tx + 24, ty + 10);
            this.ctx.lineTo(tx + 8, ty + 16);
            this.ctx.closePath();
            this.ctx.fill();
            break;

          case 'K':
            this.ctx.strokeStyle = '#ffdf00';
            this.ctx.lineWidth = 2.0;
            const spin = Math.sin(Date.now() * 0.005) * 8;
            
            this.ctx.beginPath();
            this.ctx.ellipse(tx + 16, ty + 12, Math.abs(spin), 5, 0, 0, Math.PI * 2);
            this.ctx.stroke();
            
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 16, ty + 17);
            this.ctx.lineTo(tx + 16, ty + 26);
            this.ctx.lineTo(tx + 20, ty + 26);
            this.ctx.moveTo(tx + 16, ty + 22);
            this.ctx.lineTo(tx + 19, ty + 22);
            this.ctx.stroke();
            break;

          case 'E':
            const portalActive = (this.keysCollected >= this.totalKeys);
            this.ctx.strokeStyle = portalActive ? '#00f0ff' : 'rgba(255, 255, 255, 0.15)';
            this.ctx.lineWidth = 2.5;

            this.ctx.beginPath();
            this.ctx.arc(tx + 16, ty + 16, 12, 0, Math.PI * 2);
            this.ctx.stroke();
            
            const rotation = Date.now() * 0.003;
            this.ctx.beginPath();
            this.ctx.arc(tx + 16, ty + 16, 6, rotation, rotation + Math.PI);
            this.ctx.stroke();
            break;

          case 'L':
            const glow = 10 + Math.sin(Date.now() * 0.008) * 4;
            this.ctx.fillStyle = `rgba(255, 45, 85, ${0.45 + glow*0.02})`;
            this.ctx.fillRect(tx, ty + 4, TILE_SIZE, TILE_SIZE - 4);
            
            this.ctx.strokeStyle = '#ff2d55';
            this.ctx.lineWidth = 2.5;
            this.ctx.beginPath();
            this.ctx.moveTo(tx, ty + 4);
            this.ctx.lineTo(tx + TILE_SIZE, ty + 4);
            this.ctx.stroke();
            break;

          case 'U':
            this.ctx.strokeStyle = '#bd00ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 16, ty + 6);
            this.ctx.lineTo(tx + 6, ty + 16);
            this.ctx.lineTo(tx + 12, ty + 16);
            this.ctx.lineTo(tx + 12, ty + 26);
            this.ctx.lineTo(tx + 20, ty + 26);
            this.ctx.lineTo(tx + 20, ty + 16);
            this.ctx.lineTo(tx + 26, ty + 16);
            this.ctx.closePath();
            this.ctx.stroke();
            break;

          case 'D':
            this.ctx.strokeStyle = '#bd00ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 16, ty + 26);
            this.ctx.lineTo(tx + 6, ty + 16);
            this.ctx.lineTo(tx + 12, ty + 16);
            this.ctx.lineTo(tx + 12, ty + 6);
            this.ctx.lineTo(tx + 20, ty + 6);
            this.ctx.lineTo(tx + 20, ty + 16);
            this.ctx.lineTo(tx + 26, ty + 16);
            this.ctx.closePath();
            this.ctx.stroke();
            break;
            
          case '>':
            this.ctx.strokeStyle = '#00f0ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 6, ty + 8);
            this.ctx.lineTo(tx + 18, ty + 16);
            this.ctx.lineTo(tx + 6, ty + 24);
            this.ctx.moveTo(tx + 14, ty + 8);
            this.ctx.lineTo(tx + 26, ty + 16);
            this.ctx.lineTo(tx + 14, ty + 24);
            this.ctx.stroke();
            break;

          case '<':
            this.ctx.strokeStyle = '#00f0ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.moveTo(tx + 26, ty + 8);
            this.ctx.lineTo(tx + 14, ty + 16);
            this.ctx.lineTo(tx + 26, ty + 24);
            this.ctx.moveTo(tx + 18, ty + 8);
            this.ctx.lineTo(tx + 6, ty + 16);
            this.ctx.lineTo(tx + 18, ty + 24);
            this.ctx.stroke();
            break;
        }
      }
    }
  }

  drawEntities() {
    this.movingPlatforms.forEach(plat => {
      this.ctx.fillStyle = '#0f0e26';
      this.ctx.strokeStyle = '#bd00ff';
      this.ctx.lineWidth = 2.0;
      this.ctx.fillRect(plat.x + 1, plat.y + 1, plat.width - 2, plat.height - 2);
      this.ctx.strokeRect(plat.x + 1, plat.y + 1, plat.width - 2, plat.height - 2);
    });

    this.sentinels.forEach(s => {
      this.ctx.fillStyle = '#1b1a38';
      this.ctx.strokeStyle = '#ff2d55';
      this.ctx.lineWidth = 2.0;
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, 14, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.stroke();

      this.ctx.fillStyle = '#ff2d55';
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
      this.ctx.fill();
    });

    this.lasers.forEach(las => {
      this.ctx.strokeStyle = las.color || '#ff2d55';
      
      if (las.isRing) {
        this.ctx.lineWidth = 3.0;
        this.ctx.beginPath();
        this.ctx.arc(las.x, las.y, las.radius, 0, Math.PI * 2);
        this.ctx.stroke();
      } else if (las.type === 'blink') {
        if (las.state) {
          this.ctx.lineWidth = 3.0;
          this.ctx.beginPath();
          this.ctx.moveTo(las.x1, las.y1);
          this.ctx.lineTo(las.x2, las.y2);
          this.ctx.stroke();
        } else {
          this.ctx.strokeStyle = 'rgba(189,0,255,0.15)';
          this.ctx.lineWidth = 1.0;
          this.ctx.setLineDash([5, 5]);
          this.ctx.beginPath();
          this.ctx.moveTo(las.x1, las.y1);
          this.ctx.lineTo(las.x2, las.y2);
          this.ctx.stroke();
          this.ctx.setLineDash([]);
        }
      } else {
        this.ctx.fillStyle = las.color || '#ff2d55';
        this.ctx.beginPath();
        this.ctx.arc(las.x, las.y, las.radius || 4, 0, Math.PI * 2);
        this.ctx.fill();
      }
    });

    if (this.boss) {
      const b = this.boss;
      const isFlashing = b.flashTime > 0 && Math.floor(b.flashTime / 2) % 2 === 0;

      // Boss 1: The Grid Overseer
      if (b.type === 1) {
        this.ctx.fillStyle = isFlashing ? '#ffdf00' : '#14122d';
        this.ctx.strokeStyle = '#ff2d55';
        this.ctx.lineWidth = 4.0;
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();

        this.ctx.strokeStyle = '#00f0ff';
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, b.radius * 0.5, 0, Math.PI * 2);
        this.ctx.stroke();

        this.ctx.fillStyle = '#ff2d55';
        this.ctx.beginPath();
        const lookAngle = Math.atan2(this.player.y - b.y, this.player.x - b.x);
        const lookDist = 8;
        this.ctx.arc(b.x + Math.cos(lookAngle) * lookDist, b.y + Math.sin(lookAngle) * lookDist, 8, 0, Math.PI * 2);
        this.ctx.fill();

        const btn = this.bossArenaButton;
        this.ctx.fillStyle = btn.pressed ? '#39ff14' : '#ffdf00';
        this.ctx.fillRect(btn.x, btn.y, btn.width, btn.height);
      }

      // Boss 2: Piston Titan
      else if (b.type === 2) {
        this.ctx.fillStyle = isFlashing ? '#ffdf00' : '#14122d';
        this.ctx.strokeStyle = b.state === 'CHARGE' ? '#ff2d55' : '#bd00ff';
        this.ctx.lineWidth = 4.0;
        this.ctx.fillRect(b.x, b.y, b.width, b.height);
        this.ctx.strokeRect(b.x, b.y, b.width, b.height);

        // Core visual indicators
        this.ctx.fillStyle = '#ff2d55';
        this.ctx.fillRect(b.x + 20, b.y - 8, b.width - 40, 8);
      }

      // Boss 3: Singularity Generator
      else if (b.type === 3) {
        this.ctx.fillStyle = isFlashing ? '#ffdf00' : '#080517';
        this.ctx.strokeStyle = '#bd00ff';
        this.ctx.lineWidth = 4.0;
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();

        const gravityGlow = 100 + Math.sin(Date.now() * 0.005) * 30;
        this.ctx.strokeStyle = 'rgba(189, 0, 255, 0.08)';
        this.ctx.lineWidth = 2.0;
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, gravityGlow, 0, Math.PI * 2);
        this.ctx.stroke();

        if (b.shieldUp) {
          this.ctx.strokeStyle = '#ff2d55';
          this.ctx.lineWidth = 3.0;
          [b.angle, b.angle + Math.PI].forEach(ang => {
            this.ctx.beginPath();
            this.ctx.moveTo(b.x, b.y);
            this.ctx.lineTo(b.x + Math.cos(ang) * 400, b.y + Math.sin(ang) * 400);
            this.ctx.stroke();
          });
          
          this.ctx.strokeStyle = '#00f0ff';
          this.ctx.beginPath();
          this.ctx.arc(b.x, b.y, b.radius + 15, 0, Math.PI * 2);
          this.ctx.stroke();
        }

        b.generators.forEach(g => {
          if (g.alive) {
            this.ctx.fillStyle = '#14122d';
            this.ctx.strokeStyle = '#00f0ff';
            this.ctx.lineWidth = 2.0;
            this.ctx.beginPath();
            this.ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();

            this.ctx.fillStyle = '#00f0ff';
            this.ctx.beginPath();
            this.ctx.arc(g.x, g.y, 5, 0, Math.PI * 2);
            this.ctx.fill();

            if (b.shieldUp) {
              this.ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
              this.ctx.lineWidth = 1.0;
              this.ctx.beginPath();
              this.ctx.moveTo(b.x, b.y);
              this.ctx.lineTo(g.x, g.y);
              this.ctx.stroke();
            }
          }
        });
      }

      this.boulders.forEach(rock => {
        this.ctx.fillStyle = rock.color || '#ffdf00';
        this.ctx.beginPath();
        this.ctx.arc(rock.x, rock.y, 8, 0, Math.PI * 2);
        this.ctx.fill();
      });
    }
  }

  drawParticles() {
    this.particles.forEach(part => {
      this.ctx.fillStyle = part.color;
      this.ctx.globalAlpha = part.life;
      this.ctx.fillRect(part.x - part.size / 2, part.y - part.size / 2, part.size, part.size);
    });
    this.ctx.globalAlpha = 1.0;
  }

  drawPlayer() {
    const p = this.player;

    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    
    if (p.gravity < 0) {
      this.ctx.scale(1, -1);
    }
    
    this.ctx.rotate(p.angle);

    this.ctx.fillStyle = '#ff2d55';
    this.ctx.beginPath();
    this.ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    this.ctx.lineWidth = 2.0;
    this.ctx.beginPath();
    this.ctx.arc(0, 0, p.radius - 3, 0.3, Math.PI - 0.3);
    this.ctx.stroke();

    this.ctx.fillStyle = '#ff9500';
    this.ctx.beginPath();
    this.ctx.arc(-4, -4, 3, 0, Math.PI*2);
    this.ctx.fill();

    this.ctx.restore();
    
    if (Math.abs(p.vx) > 3 && p.grounded && Math.random() < 0.25) {
      this.spawnTrail(p.x, p.y + (p.gravity > 0 ? 12 : -12), 'rgba(255, 45, 85, 0.3)');
    }
  }
}

// --- Initialize and Run ---
const game = new Game();

function gameLoop() {
  game.update();
  game.draw();
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
