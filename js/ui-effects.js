// ui-effects.js - Efectos de Interfaz de Usuario

/**
 * Crear efecto de Game Over con overlay y texto
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createGameOverEffect(scene) {
  // Overlay oscuro
  const overlay = scene.add.rectangle(
    scene.cameras.main.centerX, 
    scene.cameras.main.centerY, 
    scene.cameras.main.width, 
    scene.cameras.main.height, 
    0x000000, 
    0.7
  );
  overlay.setScrollFactor(0);
  
  // Texto de Game Over
  const gameOverText = scene.add.text(
    scene.cameras.main.centerX, 
    scene.cameras.main.centerY - 30, 
    'GAME OVER', 
    {
      fontSize: '32px',
      fill: '#ff0000',
      fontFamily: 'Arial'
    }
  );
  gameOverText.setOrigin(0.5);
  gameOverText.setScrollFactor(0);
  
  // Texto de instrucciones
  const restartText = scene.add.text(
    scene.cameras.main.centerX, 
    scene.cameras.main.centerY + 20, 
    'Presiona R para reiniciar', 
    {
      fontSize: '16px',
      fill: '#ffffff',
      fontFamily: 'Arial'
    }
  );
  restartText.setOrigin(0.5);
  restartText.setScrollFactor(0);
  
  // Efecto de entrada
  overlay.setAlpha(0);
  gameOverText.setAlpha(0);
  restartText.setAlpha(0);
  
  scene.tweens.add({
    targets: [overlay, gameOverText, restartText],
    alpha: 1,
    duration: 1000,
    ease: 'Power2'
  });
  
  console.log('💀 Efecto de Game Over creado');
}

/**
 * Crear animación de texto de puntuación
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} x - Posición X
 * @param {number} y - Posición Y
 * @param {number} points - Puntos obtenidos
 */
function createScorePopup(scene, x, y, points) {
  const scoreText = scene.add.text(x, y, `+${points}`, {
    fontSize: '16px',
    fill: '#ffff00',
    fontFamily: 'Arial',
    stroke: '#000000',
    strokeThickness: 2
  });
  scoreText.setOrigin(0.5);
  
  // Animación de subida y desvanecimiento
  scene.tweens.add({
    targets: scoreText,
    y: y - 50,
    alpha: 0,
    duration: 1000,
    ease: 'Power2',
    onComplete: () => scoreText.destroy()
  });
  
  console.log(`📈 Popup de puntuación +${points} creado`);
}

/**
 * Crear efecto de transición de nivel
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} level - Número del nivel
 */
function createLevelTransition(scene, level) {
  // Overlay blanco
  const overlay = scene.add.rectangle(
    scene.cameras.main.centerX, 
    scene.cameras.main.centerY, 
    scene.cameras.main.width, 
    scene.cameras.main.height, 
    0xffffff, 
    0
  );
  overlay.setScrollFactor(0);
  
  // Texto del nivel
  const levelText = scene.add.text(
    scene.cameras.main.centerX, 
    scene.cameras.main.centerY, 
    `NIVEL ${level}`, 
    {
      fontSize: '28px',
      fill: '#000000',
      fontFamily: 'Arial'
    }
  );
  levelText.setOrigin(0.5);
  levelText.setScrollFactor(0);
  levelText.setAlpha(0);
  
  // Animación de transición
  scene.tweens.add({
    targets: overlay,
    alpha: 1,
    duration: 500,
    onComplete: () => {
      scene.tweens.add({
        targets: levelText,
        alpha: 1,
        duration: 300,
        onComplete: () => {
          scene.time.delayedCall(1000, () => {
            scene.tweens.add({
              targets: [overlay, levelText],
              alpha: 0,
              duration: 500,
              onComplete: () => {
                overlay.destroy();
                levelText.destroy();
              }
            });
          });
        }
      });
    }
  });
  
  console.log(`🎮 Transición de nivel ${level} creada`);
}

/**
 * Crear indicador de vidas restantes
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {number} lives - Número de vidas
 */
function createLivesIndicator(scene, lives) {
  // Placeholder para futuro sistema de vidas
  console.log(`❤️ Indicador de vidas: ${lives}`);
}

/**
 * Crear animación de pausa del juego
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createPauseEffect(scene) {
  const pauseText = scene.add.text(
    scene.cameras.main.centerX, 
    scene.cameras.main.centerY, 
    'PAUSA', 
    {
      fontSize: '24px',
      fill: '#ffffff',
      fontFamily: 'Arial',
      stroke: '#000000',
      strokeThickness: 3
    }
  );
  pauseText.setOrigin(0.5);
  pauseText.setScrollFactor(0);
  
  // Efecto de parpadeo
  scene.tweens.add({
    targets: pauseText,
    alpha: 0.5,
    duration: 500,
    yoyo: true,
    repeat: -1
  });
  
  // Retornar referencia para poder destruirlo
  return pauseText;
}