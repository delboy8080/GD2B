import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Enemy from "./enemy.js"
import Collectible from "./collectible.js"
import HealthBar from "./healthBar.js"
import PlayerUI from "./PlayerUI.js"
import {Images} from "../engine/resources.js"
import Button from "./Button.js";
import Checkpoint from "./Checkpoint.js";
class Level extends Game
{
    constructor(canvas)
    {
        super(canvas);
          let canvasHeight = this.canvas.height;
      
        this.player = new Player(10, 60, Images.player, canvasHeight);
        this.camera.target = this.player;
        this.camera.confiner= new Confiner(0, 0, 2000, canvasHeight);
        
        let platforms = [
            new Platform(0, canvasHeight-40, 500, 32, 'green', Images.tile),
            new Platform(600, canvasHeight-40, 200, 32, 'green', Images.tile),
            new Platform(0, canvasHeight-200, 300, 32, 'green', Images.tile),
            new Platform(900, canvasHeight-40, 300, 32, 'green', Images.tile),
            new Platform(1300, canvasHeight-40, 300, 32, 'green', Images.tile),
        ];
        
        for(const p of platforms)
        {
            this.addGameObject(p);
        }
        
        let collectibles = [
            new Collectible(50, this.canvas.height-80, 30,30, 'yellow', Images.collectible),
            new Collectible(700, this.canvas.height-80, 30,30, 'yellow', Images.collectible)   
        ];
        for(const c of collectibles)
        {
          
            this.addGameObject(c);
        }
        
         let checkpoints = [
            new Checkpoint(915, this.canvas.height-90, 40,50, 'gold', Images.checkpoint),
            new Checkpoint(1315, this.canvas.height-90, 40,50, 'gold', Images.checkpoint)   
        ];
        for(const c of checkpoints)
        {
          
            this.addGameObject(c);
        }
        
        let enemies = [
            new Enemy(300, canvasHeight-120, 35, 50, 'red', Images.enemy, 100),
            new Enemy(660, canvasHeight-90, 35, 50, 'red', Images.enemy, 100),
            
            
        ];
         for(const e of enemies)
        {
          
            this.addGameObject(e);
           
            e.healthBar = new HealthBar(0, -15, 35, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
            
       
        }
        let playerHealthBar = new HealthBar(10,10, 250, 20, 100,this.camera, 'yellow');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        this.player.start();
        this.playerUI = new PlayerUI(this.canvas.width-100,10);
        this.addGameObject(this.playerUI);
        this.addGameObject(new Button(this.canvas.width/2-50, 10, 100, 30,'blue', "Pause"));
    }
}

export default Level