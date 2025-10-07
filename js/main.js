// main.js - Lógica Principal del Juego (Refactorizado)

// Variables globales del juego
const gameState = {
  score: 0,
  lives: 3,
  scoreText: null,
  livesText: null
};

// Configuraciones de gameplay
const gameplayConfig = {
  mario: {
    speed: 160,
    jumpForce: -250, // Ajustado para salto más realista
    bounce: 0.1
  },
  coins: {
    value: 100,
    jumpForce: -150,
    gravity: 200,
    bounce: 0.3,
    radius: 6,
    collisionSize: 14
  },
  tiles: {
    questionBlocks: [96, 97],
    usedBlocks: [100],
    platforms: [327, 328, 367, 368]
  }
};

/**
 * Función de precarga - cargar todos los assets
 */
function preload() {
  console.log('📦 Iniciando precarga de assets...');
  
  // Cargar assets del mapa
  loadMapAssets(this);
  
  // Cargar assets de Mario
  loadMarioAssets(this);
  
  console.log('✅ Precarga completada');
}

/**
 * Función de creación - configurar el juego
 */
function create() {
  console.log('🎮 Iniciando creación del nivel...');
  
  // 1. Inicializar y configurar el mapa
  const { map, tileset } = initializeMap(this);
  const layers = createMapLayers(map, tileset);
  setupTileCollisions(layers, this);
  
  // 2. Crear Mario
  this.mario = createMario(this, layers);
  
  // 3. Configurar sistemas de juego
  initializeCoinSystem(this, layers, this.mario);
  initializeBlockSystem(this);
  
  // 4. Configurar cámara
  setupCamera(this, this.mario, map);
  
  // 5. Crear animaciones de Mario
  createMarioAnimations(this);
  
  // 6. Crear interfaz de usuario
  createMarioUI(this);
  
  // Debug info
  console.log('Mario creado en:', this.mario.x, this.mario.y);
  console.log('Tamaño del mapa:', map.widthInPixels, 'x', map.heightInPixels);
  console.log('Monedas iniciales en el grupo:', this.coins.children.size);
  console.log('🎮 Tiles ID 97 configurados como bloques de pregunta');
  console.log('✅ Nivel creado exitosamente');
}

/**
 * Función de actualización - loop principal del juego
 */
function update() {
  // Actualizar movimiento de Mario
  updateMarioMovement(this, this.mario);
}

// Configuración del juego
const config = {
  type: Phaser.AUTO,
  width: 256,
  height: 240,
  backgroundColor: '#5c94fc',
  zoom: 2,
  physics: {
    default: 'arcade',
    arcade: { 
      debug: false,
      gravity: { y: 300 }
    }
  },
  scene: {
    preload,
    create,
    update
  }
};

// Inicializar el juego
console.log('🎮 Inicializando Mario Clone...');
const game = new Phaser.Game(config);