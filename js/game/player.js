import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import Input from "../engine/input.js";
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"
import {Images, AudioFiles} from "../engine/resources.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"
import {santaRun, santaIdle} from "./SanataAnimations.js"
class Player extends GameObject
{
    constructor(x, y, img, gl)
    {
        super(x,y);
        //this.renderer = new Renderer('blue', 35,50, img);
        //this.addComponent(this.renderer);
        
        
        this.animator = new Animator('blue', 35, 50);
        this.addComponent(this.animator);
      
         let walk = new Animation('blue', 35, 50, santaRun, 11);
        let idle = new Animation('blue', 35, 50, santaIdle, 16);
        this.animator.addAnimation("walk", walk);
        this.animator.addAnimation("idle", idle);
        this.animator.setAnimation("idle");
        this.renderer = this.animator;
        
        
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Input());
        this.tag = "player";
        this.speed = 100;
        this.direction=-1;
        
        this.isOnPlatform = false;
        this.isJumping = false;
        this.jumpForce = 300;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.health = 100;
        this.healthbar = null;
        this.coolDownTimer = 0.5;
        this.coolDownValue = 0.5;
        this.score = 0;
        this.lastCheckpoint = {x:x, y:y};
        this.groundLevel = gl;
    }
    fire()
    {
        if(this.coolDownTimer > this.coolDownValue)
        {
            this.coolDownTimer = 0;
            let renderer = this.getComponent(Renderer);
            this.game.addGameObject( new Projectile(this.x + renderer.width/2,
            this.y + renderer.height/2, {x:150*-this.direction,y:0}, Images.enemyProjectile, this));
            AudioFiles.shoot.play();
        }
    }
    setHealthBar(hb)
    {
        this.healthbar = hb;
    }
    updateHealthBar(newValue)
    {
        this.healthbar.setCurrentHealth(newValue);
    }
    hit()
    {
        this.health -=10;
        this.updateHealthBar(this.health);
        if(this.health <= 0)
        {
            this.die();
        }
    }
    die()
    {
        this.x = this.lastCheckpoint.x;
        this.y = this.lastCheckpoint.y;
        this.health = 100;
        this.updateHealthBar(this.health);
        
        
    }
    start()
    {
       
    }
    update(deltaTime)
    {
        
        const physics = this.getComponent(Physics);
        const input = this.getComponent(Input);
        
        if(input.isKeyDown('ArrowLeft')||input.isKeyDown('KeyA'))
        {
            physics.velocity.x = -this.speed;
            this.direction=1;
            this.animator.setAnimation("walk");
        }
        else if(input.isKeyDown('ArrowRight')||input.isKeyDown('KeyD'))
        {
            physics.velocity.x = this.speed;
            this.direction=-1;
             this.animator.setAnimation("walk");
        }
        else
        {
             this.animator.setAnimation("idle");
            physics.velocity.x = 0;
        }
        if(input.isKeyDown('Space') && this.isOnPlatform)
        {
            this.startJump();
        }
        if(input.isKeyDown('Enter'))
        {
            this.fire();
        }
        if(this.isJumping)
        {
            this.updateJump(deltaTime);
        }
        let platforms = this.game.gameObjects.filter((obj) => obj.tag == 'platform');
        for(const p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                if(this.isJumping==false)
                {
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    this.y = p.y - this.renderer.height;
                    this.isOnPlatform = true;
                }
            }
        }
        let collectibles = this.game.gameObjects.filter((obj) => obj.tag == "collectible");
        for(const c of collectibles)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                AudioFiles.collect.play();
                this.score +=10;
                this.emitParticles(c);
                this.game.removeGameObject(c);
            }
        }
        
        let checkpoints = this.game.gameObjects.filter((obj)=> obj.tag == "checkpoint");
        for(const c of checkpoints)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                this.lastCheckpoint = {x: c.x, y: c.y-this.getComponent(Renderer).height};
            }
        }
        
         let enemies = this.game.gameObjects.filter((obj)=> obj.tag == "enemy");
        for(const e of enemies)
        {
            if(physics.isColliding(e.getComponent(Physics)))
            {
                this.die();
            }
        }
        this.coolDownTimer += deltaTime;
        super.update(deltaTime);
        if(this.y > this.groundLevel)
        {
            this.die();
        }
    }
    
    startJump()
    {
        if(this.isOnPlatform)
        {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    }
    updateJump(deltaTime)
    {
        const physics = this.getComponent(Physics);
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer <0 || physics.velocity.y >=0)
        {
            this.isJumping = false;
        }
    }
    
    emitParticles(collectible)
    {
        const particleSystem = new ParticleSystem
        (collectible.x,collectible.y, 'yellow', 20, 1, 0.5);
        this.game.addGameObject(particleSystem);
    }
}

export default Player