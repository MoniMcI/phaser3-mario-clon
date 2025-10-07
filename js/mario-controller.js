// mario-controller.js - Controlador de Mario

/**
 * Cargar assets específicos de Mario
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function loadMarioAssets(scene) {
  console.log('🏃 Cargando assets de Mario...');
  
  // Cargar el spritesheet de Mario
  scene.load.spritesheet('mario', 'assets/sprites/small-mario-sprite.png', {
    frameWidth: 16,
    frameHeight: 16
  });
  
  console.log('✅ Assets de Mario cargados');
}

/**
 * Crear y configurar el sprite de Mario
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Object} layers - Las capas del mapa para colisiones
 * @returns {Phaser.GameObjects.Sprite} - El sprite de Mario
 */
function createMario(scene, layers) {
  console.log('🏃 Creando Mario...');
  
  // Crear Mario - POSICIÓN CORREGIDA PARA EL PISO EN Y=208
  const mario = scene.physics.add.sprite(50, 180, 'mario'); // Y=180 para que esté bien sobre el piso
  mario.setCollideWorldBounds(true);
  mario.setBounce(gameplayConfig.mario.bounce);
  
  // Configurar colisiones con el mapa
  scene.physics.add.collider(mario, layers.sueloLayer);
  scene.physics.add.collider(mario, layers.plataformas);
  
  // Crear controles
  scene.cursors = scene.input.keyboard.createCursorKeys();
  
  // Empezar con animación idle
  mario.anims.play('idle', true);

  console.log('Mario creado en:', mario.x, mario.y);
  
  return mario;
}

/**
 * Actualizar el movimiento y animaciones de Mario
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Phaser.GameObjects.Sprite} mario - El sprite de Mario
 */
function updateMarioMovement(scene, mario) {
  if (!mario) return;
  
  // Verificar si Mario se cayó del mapa
  if (mario.y > 300) {
    resetMario(scene, mario);
    return;
  }
  
  const config = gameplayConfig.mario;
  
  // Movimiento horizontal
  if (scene.cursors.left.isDown) {
    mario.body.setVelocityX(-config.speed);
    mario.setFlipX(true);
    if (mario.body.onFloor()) {
      mario.anims.play('walk', true);
    }
  } else if (scene.cursors.right.isDown) {
    mario.body.setVelocityX(config.speed);
    mario.setFlipX(false);
    if (mario.body.onFloor()) {
      mario.anims.play('walk', true);
    }
  } else {
    mario.body.setVelocityX(0);
    if (mario.body.onFloor()) {
      mario.anims.play('idle', true);
    }
  }
  
  // Salto
  if (scene.cursors.up.isDown && mario.body.onFloor()) {
    mario.body.setVelocityY(config.jumpForce);
    mario.anims.play('jump', true);
  }
  
  // Animación en el aire
  if (!mario.body.onFloor() && mario.body.velocity.y > 0) {
    mario.anims.play('jump', true);
  }
}

/**
 * Resetear Mario cuando se cae del mapa
 * @param {Phaser.Scene} scene - La escena de Phaser
 * @param {Phaser.GameObjects.Sprite} mario - El sprite de Mario
 */
function resetMario(scene, mario) {
  console.log('💀 Mario se cayó - Reseteando posición');
  
  // Reducir vidas
  gameState.lives--;
  if (gameState.livesText) {
    gameState.livesText.setText('Lives: ' + gameState.lives);
  }
  
  // Efecto visual
  createLifeLossEffect(scene);
  
  if (gameState.lives <= 0) {
    console.log('💀 Game Over');
    createGameOverEffect(scene);
    
    // Pausar el juego
    scene.physics.pause();
    mario.setTint(0xff0000);
    
    // Configurar reinicio con R
    scene.input.keyboard.once('keydown-R', () => {
      scene.scene.restart();
      gameState.lives = 3;
      gameState.score = 0;
    });
  } else {
    // Resetear posición
    mario.setPosition(50, 180);
    mario.body.setVelocity(0, 0);
    mario.clearTint();
  }
}

/**
 * Crear la interfaz de usuario para Mario
 * @param {Phaser.Scene} scene - La escena de Phaser
 */
function createMarioUI(scene) {
  console.log('🖥️ Creando interfaz de usuario...');
  
  // UI del score y vidas
  gameState.scoreText = scene.add.text(16, 16, 'Score: 0', { 
    fontSize: '16px', 
    fill: '#ffffff',
    fontFamily: 'Arial'
  });
  gameState.scoreText.setScrollFactor(0); // Mantener fijo en pantalla
  
  gameState.livesText = scene.add.text(16, 40, 'Lives: 3', { 
    fontSize: '16px', 
    fill: '#ffffff',
    fontFamily: 'Arial'
  });
  gameState.livesText.setScrollFactor(0);
  
  console.log('✅ Interfaz de usuario creada');
}