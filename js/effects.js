// effects.js - Efectos Visuales y Partículas

/**
 * Crear efectos visuales para recolectar monedas
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} x - Posición X
 * @param {number} y - Posición Y
 */
function createCoinCollectEffect(scene, x, y) {
  // Efecto de partículas doradas
  for (let i = 0; i < 5; i++) {
    const particle = scene.add.circle(x, y, 2, 0xffff00);
    scene.tweens.add({
      targets: particle,
      x: x + Phaser.Math.Between(-20, 20),
      y: y + Phaser.Math.Between(-20, 20),
      alpha: 0,
      duration: 500,
      onComplete: () => particle.destroy()
    });
  }
  
  // Flash de pantalla dorado
  scene.cameras.main.flash(100, 255, 255, 0);
  
  console.log('✨ Efecto de recolección de moneda creado');
}

/**
 * Crear animación de pulsación para monedas
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Phaser.GameObjects.GameObject} coin - La moneda
 */
function createCoinPulseAnimation(scene, coin) {
  scene.tweens.add({
    targets: coin,
    scaleX: 1.2,
    scaleY: 1.2,
    duration: 300,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
  });
}

/**
 * Crear efectos visuales para golpear bloques
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} x - Posición X del bloque
 * @param {number} y - Posición Y del bloque
 */
function createBlockHitEffect(scene, x, y) {
  // Vibración de cámara
  scene.cameras.main.shake(100, 0.01);
  
  // Partículas de ladrillo (opcional para futuro)
  /*
  for (let i = 0; i < 3; i++) {
    const debris = scene.add.rectangle(x, y, 4, 4, 0x8B4513);
    scene.tweens.add({
      targets: debris,
      x: x + Phaser.Math.Between(-15, 15),
      y: y + Phaser.Math.Between(-15, 5),
      alpha: 0,
      duration: 800,
      onComplete: () => debris.destroy()
    });
  }
  */
  
  console.log('💥 Efecto de golpe de bloque creado');
}

/**
 * Crear flash cuando Mario pierde una vida
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createLifeLossEffect(scene) {
  scene.cameras.main.flash(200, 255, 0, 0);
  console.log('⚡ Efecto de pérdida de vida creado');
}

/**
 * Crear efecto de explosión (para enemigos futuros)
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} x - Posición X
 * @param {number} y - Posición Y
 */
function createExplosionEffect(scene, x, y) {
  // Placeholder para futuras explosiones
  scene.cameras.main.shake(150, 0.02);
  console.log('💥 Efecto de explosión creado');
}

/**
 * Crear efecto de power-up (para futuro)
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} x - Posición X
 * @param {number} y - Posición Y
 */
function createPowerUpEffect(scene, x, y) {
  // Placeholder para efectos de power-up
  scene.cameras.main.flash(100, 255, 255, 255);
  console.log('⭐ Efecto de power-up creado');
}