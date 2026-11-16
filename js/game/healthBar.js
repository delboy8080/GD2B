import GameObject from "../engine/gameobject.js"

class HealthBar extends GameObject
{
    constructor(x, y, w, h, maxHealth,relative, color = 'yellow')
    {
        super(x, y);
        this.width = w;
        this.height = h;
        this.maxHealth = maxHealth;
        this.currentHealth = maxHealth;
        this.color = color;
        this.relativeObject = relative;
    }
    
    draw(ctx)
    {
        
        let camera = this.relativeObject;
        ctx.fillStyle = 'black';
        ctx.fillRect(camera.x+this.x, camera.y + this.y, this.width, this.height);
        let hbw = (this.width * this.currentHealth / this.maxHealth)-2;
        ctx.fillStyle = this.color;
        ctx.fillRect(camera.x+this.x+1, camera.y+1 + this.y, hbw, this.height-2);
       
    }
    
    setCurrentHealth(ch)
    {
        this.currentHealth = ch;
    }
}

export default HealthBar


