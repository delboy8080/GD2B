let santaRun = [];
for(let i = 0; i < 11; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Run/Run ("+ (i+1)+").png";
    santaRun.push(img);
}

let santaIdle = [];
for(let i = 0; i < 16; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Idle/Idle ("+ (i+1)+").png";
    santaIdle.push(img);
}
export {santaRun, santaIdle};
