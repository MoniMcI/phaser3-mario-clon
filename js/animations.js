// animations.js - Animaciones de Sprites y Personajes

/**
 * Crear todas las animaciones de Mario
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createMarioAnimations(scene) {
  console.log('🎬 Creando animaciones de Mario...');

  // Animación idle (parado)
  scene.anims.create({
    key: 'idle',
    frames: [{ key: 'mario', frame: 0 }],
    frameRate: 10
  });
  
  // Animación de caminar
  scene.anims.create({
    key: 'walk',
    frames: scene.anims.generateFrameNumbers('mario', { start: 1, end: 2 }),
    frameRate: 10,
    repeat: -1
  });

  // Animación de salto
  scene.anims.create({
    key: 'jump',
    frames: [{ key: 'mario', frame: 3 }],
    frameRate: 10
  });

  console.log('✅ Animaciones de Mario creadas');
}

/**
 * Crear animaciones de enemigos (para futuro)
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createEnemyAnimations(scene) {
  // Placeholder para futuras animaciones de enemigos
  console.log('🎬 Animaciones de enemigos listas para implementar');
}

/**
 * Crear animaciones de power-ups (para futuro)
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createPowerUpAnimations(scene) {
  // Placeholder para futuras animaciones de power-ups
  console.log('🎬 Animaciones de power-ups listas para implementar');
}