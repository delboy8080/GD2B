import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Level from "./level.js"
class Button extends GameObject
{
    constructor(x, y, w, h, col, text)
    {
        super(x, y);
        this.addComponent(new Renderer(w, h));
        this.width = w;
        this.height = h;
        this.color = col;
        this.text = text;
        this.boundClick = this.click.bind(this);
        document.addEventListener('click', this.boundClick, false);
    }
    
    draw(ctx)
    {
        
        let cam = this.game.camera;
        ctx.fillStyle = this.color;
        ctx.fillRect(cam.x+this.x, cam.y + this.y, this.width, this.height);
        ctx.font = "20px Arial";
        ctx.textAlign = "center";
        ctx.fillStyle = "white";
        let metrics = ctx.measureText(this.text);
        let fontHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
        ctx.textBaseline= "bottom";
        ctx.fillText(this.text, cam.x+this.x+this.width/2, cam.y + this.y+(fontHeight)); 
    }
    
    click(event)
    {
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.width;
        let height = this.height;
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;
        if(mouseX > this.x && mouseX < this.x + width &&
                mouseY > this.y && mouseY < this.y + this.height)
        {
            if(this.text == "Start")
            {
                document.removeEventListener('click', this.boundClick, false);
                //document.('click', this.click.bind(this), false);
                const level = new Level(this.game.canvas.id);
                level.start();
            }
            else if(this.text == "Pause")
            {
                this.game.setPause();
            }
        }
    }
}

export default Button