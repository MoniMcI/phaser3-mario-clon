// coin-system.js - Sistema de Monedas

/**
 * Inicializar el sistema de monedas
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Object} layers - Las capas del mapa
 * @param {Phaser.GameObjects.Sprite} mario - El sprite de Mario
 */
function initializeCoinSystem(scene, layers, mario) {
  console.log('🪙 Inicializando sistema de monedas...');
  
  // Crear grupo de monedas
  scene.coins = scene.physics.add.group();
  
  // IMPORTANTE: Las monedas SOLO colisionan con el suelo, NO con plataformas
  // Esto permite que caigan hasta el suelo y Mario las pueda agarrar desde abajo
  scene.physics.add.collider(scene.coins, layers.sueloLayer);
  
  // Colisión entre Mario y las monedas
  scene.physics.add.overlap(mario, scene.coins, collectCoin, null, scene);
  
  console.log('✅ Sistema de monedas inicializado');
}

/**
 * Crear una nueva moneda
 * @param {number} x - Posición X
 * @param {number} y - Posición Y
 */
function createCoin(x, y) {
  console.log(`🪙 Creando moneda en (${x}, ${y})`);
  
  const config = gameplayConfig.coins;
  
  // Crear moneda como círculo dorado simple - SIN usar tileset problemático
  const coin = this.add.circle(x, y, config.radius, 0xFFD700); // Círculo dorado
  
  // Configurar physics
  this.physics.world.enable(coin);
  coin.body.setSize(config.collisionSize, config.collisionSize); // Área de colisión más grande para fácil recolección
  coin.body.setBounce(config.bounce); // Un poco de rebote al tocar el suelo
  coin.body.setCollideWorldBounds(true); // No salir del mundo
  coin.body.setGravityY(config.gravity); // Gravedad extra para que caiga más rápido
  this.coins.add(coin);
  
  // Impulso inicial hacia arriba (como Mario original)
  coin.body.setVelocityY(config.jumpForce); // Saltar hacia arriba primero
  
  // Usar animación de pulsación del módulo effects.js
  createCoinPulseAnimation(this, coin);
  
  console.log(`✅ Moneda dorada creada en (${x}, ${y}) - caerá hasta el suelo`);
}

/**
 * Función para recolectar monedas
 * @param {Phaser.GameObjects.Sprite} mario - El sprite de Mario
 * @param {Phaser.GameObjects.GameObject} coin - La moneda
 */
function collectCoin(mario, coin) {
  console.log('🪙 Moneda recolectada!');
  
  // Destruir la moneda
  coin.destroy();
  
  // Aumentar puntuación
  gameState.score += gameplayConfig.coins.value;
  if (gameState.scoreText) {
    gameState.scoreText.setText('Score: ' + gameState.score);
  }
  
  // Usar efecto visual del módulo effects.js
  createCoinCollectEffect(this, coin.x, coin.y);
  
  // Crear popup de puntuación
  createScorePopup(this, coin.x, coin.y, gameplayConfig.coins.value);
}

/**
 * Buscar monedas en el tilemap (para futuro uso)
 * @param {Phaser.Tilemaps.Tilemap} map - El mapa del nivel
 * @param {number} coinTileId - ID del tile de moneda
 */
function findCoinsInTilemap(map, coinTileId) {
  console.log('🔍 Buscando monedas en el tilemap...');
  
  // Placeholder para futura implementación
  // Actualmente las monedas se crean dinámicamente desde bloques de pregunta
  
  console.log('💡 Las monedas se crean dinámicamente desde bloques de pregunta');
}