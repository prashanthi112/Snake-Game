const SIZE = 5;
const EMPTY = "🟩", SNAKE = "🐍", FOOD = "🍎";

let snake = [{x:2, y:2}];
let food = {x:Math.floor(Math.random()*SIZE), y:Math.floor(Math.random()*SIZE)};
let dir = null, score = 0;

function draw() {
  let board = "";
  for (let y=0; y<SIZE; y++) {
    for (let x=0; x<SIZE; x++) {
      if (snake.some(p=>p.x===x && p.y===y)) board += SNAKE;
      else if (food.x===x && food.y===y) board += FOOD;
      else board += EMPTY;
    }
    board += "\n";
  }
  document.getElementById("game").innerText = `Score: ${score}\n\n${board}`;
}

function move() {
  if (!dir) return;
  let head = {...snake[0]};
  if (dir==="ArrowUp") head.y--;
  if (dir==="ArrowDown") head.y++;
  if (dir==="ArrowLeft") head.x--;
  if (dir==="ArrowRight") head.x++;

  // hit wall or itself
  if (head.x<0||head.y<0||head.x>=SIZE||head.y>=SIZE||snake.some(p=>p.x===head.x&&p.y===head.y)) {
    alert("Game Over! Score: " + score);
    clearInterval(loop);
    return;
  }

  snake.unshift(head);
  if (head.x===food.x && head.y===food.y) {
    score++;
    food = {x:Math.floor(Math.random()*SIZE), y:Math.floor(Math.random()*SIZE)};
  } else snake.pop();

  draw();
}

window.onkeydown = e => {
  if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)) dir = e.key;
};

draw();
alert("Use arrow keys to move 🐍");
let loop = setInterval(move, 800);
