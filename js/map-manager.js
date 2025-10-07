// map-manager.js - Gestión del Mapa y Tiles

/**
 * Inicializar y configurar el mapa del nivel
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @returns {Object} - Objetos del mapa (map, layers, tileset)
 */
function initializeMap(scene) {
  console.log('🗺️ Inicializando mapa del nivel...');
  
  // Crear el mapa
  const map = scene.make.tilemap({ key: 'map' });

  // Ajustar el mundo físico al tamaño completo del mapa
  scene.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

  // Añadir el tileset
  const tileset = map.addTilesetImage('tilesetmario', 'tiles');

  console.log('✅ Mapa creado:', map.widthInPixels, 'x', map.heightInPixels);
  
  return { map, tileset };
}

/**
 * Crear y configurar todas las capas del mapa
 * @param {Phaser.Tilemaps.Tilemap} map - El mapa de Phaser
 * @param {Phaser.Tilemaps.Tileset} tileset - El tileset del mapa
 * @returns {Object} - Las capas creadas
 */
function createMapLayers(map, tileset) {
  console.log('🏗️ Creando capas del mapa...');
  
  // Crear TODAS las capas en el orden correcto (de fondo a frente)
  const sueloLayer = map.createLayer('suelo', tileset, 0, 0);
  const plataformas = map.createLayer('plataformas', tileset, 0, 0);
  const paisaje = map.createLayer('paisaje', tileset, 0, 0);

  console.log('✅ Capas del mapa creadas: suelo, plataformas, paisaje');
  
  return { sueloLayer, plataformas, paisaje };
}

/**
 * Configurar colisiones de los tiles
 * @param {Object} layers - Las capas del mapa
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function setupTileCollisions(layers, scene) {
  console.log('🔧 Configurando colisiones de tiles...');
  
  const { sueloLayer, plataformas } = layers;
  
  // Configurar colisiones para los tiles sólidos
  sueloLayer.setCollisionByProperty({ solid: true });

  // CONFIGURAR COLISIONES PARA PLATAFORMAS Y BLOQUES DE PREGUNTA
  // Los tiles con propiedad "solid: true" o "question: true" son sólidos
  plataformas.setCollisionByProperty({ solid: true });
  plataformas.setCollisionByProperty({ question: true });
  
  // También configurar colisiones por índices específicos para asegurar que funcionan
  const collisionTiles = [0, 96, 97, 100, 327, 328, 367, 368];
  plataformas.setCollision(collisionTiles); 
  
  console.log('🔧 Configurando colisiones: tiles con "solid" o "question" serán sólidos');
  console.log('🔧 Tiles específicos:', collisionTiles.join(', '));
  
  // Configurar callback SOLO para bloques de pregunta (no para bloques usados)
  const questionTiles = gameplayConfig.tiles.questionBlocks;
  plataformas.setTileIndexCallback(questionTiles, hitQuestionTile, scene);
  
  console.log('🎯 Callbacks configurados para tiles de pregunta:', questionTiles.join(', '));
}

/**
 * Configurar la cámara para seguir al jugador
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Phaser.GameObjects.Sprite} player - El sprite del jugador
 * @param {Phaser.Tilemaps.Tilemap} map - El mapa del nivel
 */
function setupCamera(scene, player, map) {
  console.log('📹 Configurando cámara...');
  
  // Ajustar la cámara al mapa
  scene.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
  scene.cameras.main.startFollow(player);
  
  console.log('✅ Cámara configurada para seguir al jugador');
}

/**
 * Cargar todos los assets necesarios para el mapa
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function loadMapAssets(scene) {
  console.log('📦 Cargando assets del mapa...');
  
  // Tileset (la imagen de los bloques)
  scene.load.image('tiles', 'assets/tiles/world-tileset.png');

  // Mapa en formato JSON exportado desde Tiled
  scene.load.tilemapTiledJSON('map', 'assets/maps/maplevel1.json');
  
  console.log('✅ Assets del mapa cargados');
}