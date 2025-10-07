// block-system.js - Sistema de Bloques de Pregunta

/**
 * Inicializar el sistema de bloques
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function initializeBlockSystem(scene) {
  console.log('🧱 Inicializando sistema de bloques...');
  
  // Crear grupo de bloques de pregunta
  scene.questionBlocks = scene.physics.add.group();
  
  console.log('🎯 Usando tiles ID 97 como bloques de pregunta directamente');
  console.log('✅ Sistema de bloques inicializado');
}

/**
 * Función principal para manejar golpes a bloques de pregunta (tiles)
 * @param {Phaser.GameObjects.Sprite} sprite - Mario
 * @param {Phaser.Tilemaps.Tile} tile - El tile golpeado
 */
function hitQuestionTile(sprite, tile) {
  console.log('🎯 Tile golpeado:', tile.index, 'en posición:', tile.pixelX, tile.pixelY);
  
  // Verificar que Mario esté golpeando desde abajo
  if (sprite.body.velocity.y >= 0) {
    console.log('❌ Mario no está golpeando desde abajo');
    return true; // Continuar con colisión normal
  }
  
  // Verificar que sea un bloque de pregunta activo
  const questionTiles = gameplayConfig.tiles.questionBlocks;
  if (!questionTiles.includes(tile.index)) {
    console.log('❌ No es un bloque de pregunta activo');
    return true; // Continuar con colisión normal
  }
  
  console.log('✅ ¡Bloque de pregunta golpeado correctamente!');
  
  // Cambiar a tile usado
  const usedTileId = gameplayConfig.tiles.usedBlocks[0]; // tile 100
  tile.index = usedTileId;
  
  // Crear moneda arriba del bloque
  const coinX = tile.pixelX + 8; // Centro del tile
  const coinY = tile.pixelY - 16; // Arriba del tile
  createCoin.call(this, coinX, coinY);
  
  // Usar efecto visual del módulo effects.js
  createBlockHitEffect(this, tile.pixelX, tile.pixelY);
  
  console.log('✅ Bloque cambiado a usado y moneda creada');
  
  return false; // Detener procesamiento adicional
}

/**
 * Crear un bloque de pregunta como sprite (para futuro uso)
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} x - Posición X
 * @param {number} y - Posición Y
 * @param {number} tileFrame - Frame del tile
 */
function createQuestionBlock(scene, x, y, tileFrame) {
  console.log(`🎮 Creando bloque de pregunta en (${x}, ${y}) con frame ${tileFrame}`);
  
  const block = scene.add.sprite(x, y, 'tiles');
  block.setFrame(tileFrame);
  block.setOrigin(0, 0); // Alinear con el grid
  
  // Configurar physics para colisiones
  scene.physics.world.enable(block);
  block.body.setImmovable(true);
  block.body.setSize(16, 16); // Tamaño exacto del tile
  
  // Propiedades del bloque
  block.isQuestionBlock = true;
  block.isActive = true;
  block.originalFrame = tileFrame;
  
  // Agregar al grupo de bloques de pregunta
  scene.questionBlocks.add(block);
  
  // ANIMACIÓN DE BLOQUES DE PREGUNTA (3 frames)
  animateQuestionBlock(scene, block);
  
  console.log(`✅ Bloque de pregunta creado exitosamente en (${x}, ${y})`);
  return block;
}

/**
 * Animar un bloque de pregunta
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Phaser.GameObjects.Sprite} block - El sprite del bloque
 */
function animateQuestionBlock(scene, block) {
  // Usar los frames correctos: 95, 96, 97
  const questionFrames = [95, 96, 97];
  
  // Inicializar con el primer frame
  block.setFrame(95);
  
  // Crear animación cíclica entre los 3 frames
  let currentFrameIndex = 0;
  scene.tweens.add({
    targets: block,
    duration: 600,
    repeat: -1,
    onRepeat: () => {
      currentFrameIndex = (currentFrameIndex + 1) % questionFrames.length;
      block.setFrame(questionFrames[currentFrameIndex]);
    }
  });
}

/**
 * Manejar colisión con bloques de pregunta sprite (para futuro uso)
 * @param {Phaser.GameObjects.Sprite} mario - Mario
 * @param {Phaser.GameObjects.Sprite} block - El bloque
 */
function hitQuestionBlock(mario, block) {
  // Solo activar si Mario golpea desde abajo y el bloque está activo
  if (mario.body.velocity.y < 0 && mario.y > block.y && block.isActive) {
    
    // Desactivar el bloque
    block.isActive = false;
    
    // PARAR LA ANIMACIÓN del bloque de pregunta
    this.tweens.killTweensOf(block);
    
    // CAMBIAR A BLOQUE USADO
    const usedBlockTileId = 98;
    block.setFrame(usedBlockTileId);
    
    // Efecto visual: el bloque se mueve hacia arriba y baja
    this.tweens.add({
      targets: block,
      y: block.y - 4,
      duration: 100,
      yoyo: true,
      ease: 'Power2'
    });
    
    // Crear moneda
    createCoin(this, block.x + 8, block.y - 16);
    
    console.log('✅ Bloque de pregunta golpeado - moneda creada');
  }
}

/**
 * Crear bloques de pregunta desde el mapa (para futuro uso)
 * @param {Phaser.Tilemaps.Tilemap} map - El mapa del nivel
 * @param {Phaser.Tilemaps.Tileset} tileset - El tileset
 */
function createQuestionBlocksFromMap(map, tileset) {
  console.log('🔍 Buscando bloques de pregunta en el mapa...');
  
  // Esta función está deshabilitada porque usamos tiles directamente
  // En el futuro podría usarse para convertir tiles en sprites
  
  console.log('💡 Actualmente usando tiles directamente en lugar de sprites');
}