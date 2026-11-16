import GameObject from "../engine/gameObject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import {Images} from "../engine/resources.js"
import Projectile from "./projectile.js"
import HealthBar from "./healthBar.js"
class Enemy extends GameObject
{
    constructor(x, y, w, h, color, img, moveLimit)
    {
        super(x,y);
        this.addComponent(new Renderer(color, w, h, img));
        this.addComponent(new Physics({x:50, y:0}, {x:0, y:0}));
        this.tag = "enemy";
        this.moveLimit = moveLimit;
        this.amountMoved = 0;
        this.direction = -1;
        this.radius = 100;
        this.coolDownTime = 1;
        this.coolDownElapsed = 0;
        this.healthBar=null;
        this.health = 5;
    }
    hit()
    {
        this.health --;
        this.healthBar.setCurrentHealth(this.health);
        if(this.health == 0)
        {
            this.game.removeGameObject(this.healthBar);
            this.game.removeGameObject(this);
            
        }
    }
    update(deltaTime)
    {
        const physics = this.getComponent(Physics);
        if(this.amountMoved < this.moveLimit)
        {
            this.amountMoved += Math.abs(physics.velocity.x) * deltaTime;
        }
        else
        {
            physics.velocity.x *=-1;
            this.direction *=-1;
            this.amountMoved=0;
        }
        let platforms = this.game.gameObjects.filter((obj)=>obj.tag=="platform");
        for(let p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = p.y - this.getComponent(Renderer).height;
            }
        }
        let player = this.game.gameObjects.filter((obj)=>obj.tag=="player")[0];
        let xDiff = player.x - this.x;
        let yDiff = player.y - this.y;
        let distanceToPlayer = Math.sqrt(xDiff*xDiff + yDiff*yDiff);
        if(distanceToPlayer < this.radius)
        {
            if(this.coolDownElapsed <= 0)
                this.fire(xDiff);
        }
        this.coolDownElapsed -= deltaTime;
        super.update(deltaTime);    
    }
    fire(xDiff)
    {
        this.coolDownElapsed = this.coolDownTime;
        if(xDiff < 0 && this.direction == 1)
        {
            this.game.addGameObject(new Projectile(this.x, this.y,{x:-150, y:0}, 
            Images.enemyProjectile, this));
        }
        else if(xDiff > 0 && this.direction==-1)
        {
            this.game.addGameObject(new Projectile(this.x, this.y,{x:150, y:0}, 
            Images.enemyProjectile, this));
        }
    }
}

export default Enemy
