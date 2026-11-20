import Game from "../engine/game.js"
import Button from "./Button.js"

class Menu extends Game
{
    constructor (canvasId)
    {
        super(canvasId);
        let start = new Button(this.canvas.width/2-50,100,100,30,'blue',"Start");
        this.addGameObject(start);
        this.camera.target = start;
    }
}

export default Menu;