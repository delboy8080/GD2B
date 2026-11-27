// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),
  tile: new Image(),
  enemyProjectile: new Image(),
  checkpoint: new Image()
  
  // The Image instance for the enemy.
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  shoot: new Audio('./resources/Audio/laser.mp3'), // The file path of the jump sound.
  collect: new Audio('./resources/audio/pickup.mp3'), // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/Santa.png'; // Update the image path
Images.tile.src = './resources/images/Ground/GrassCliffMid.png';
// Set the source of the enemy image.
Images.enemy.src = './resources/images/player/player.png'; // Update the image path
Images.enemyProjectile.src = './resources/images/enemy/laser-bullet.png';
Images.collectible.src = "./resources/images/collectible/star.png";
Images.checkpoint.src = "./resources/images/Loli.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
