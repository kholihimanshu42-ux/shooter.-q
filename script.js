const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");

let playerX = window.innerWidth / 2;

let score = 0;

player.style.left = playerX + "px";

function moveLeft(){

  playerX -= 30;

  if(playerX < 0)
    playerX = 0;

  player.style.left = playerX + "px";
}

function moveRight(){

  playerX += 30;

  if(playerX > window.innerWidth - 70)
    playerX = window.innerWidth - 70;

  player.style.left = playerX + "px";
}

function shoot(){

  const bullet = document.createElement("div");

  bullet.classList.add("bullet");

  bullet.style.left = playerX + 25 + "px";

  bullet.style.bottom = "70px";

  gameArea.appendChild(bullet);

  let bulletMove = setInterval(()=>{

    bullet.style.bottom =
      parseInt(bullet.style.bottom) + 10 + "px";

    let enemies =
      document.querySelectorAll(".enemy");

    enemies.forEach((enemy)=>{

      let b = bullet.getBoundingClientRect();

      let e = enemy.getBoundingClientRect();

      if(
        b.left < e.right &&
        b.right > e.left &&
        b.top < e.bottom &&
        b.bottom > e.top
      ){

        enemy.remove();

        bullet.remove();

        score += 10;

        scoreText.innerHTML =
          "Score: " + score;
      }
    });

    if(parseInt(bullet.style.bottom) > 700){

      bullet.remove();

      clearInterval(bulletMove);
    }

  },30);
}

function createEnemy(){

  const enemy = document.createElement("div");

  enemy.classList.add("enemy");

  enemy.style.left =
    Math.random() *
    (window.innerWidth - 60) + "px";

  enemy.style.top = "0px";

  gameArea.appendChild(enemy);

  let enemyMove = setInterval(()=>{

    enemy.style.top =
      parseInt(enemy.style.top) + 5 + "px";

    let e = enemy.getBoundingClientRect();

    let p = player.getBoundingClientRect();

    if(
      e.left < p.right &&
      e.right > p.left &&
      e.top < p.bottom &&
      e.bottom > p.top
    ){

      alert("Game Over");

      location.reload();
    }

    if(parseInt(enemy.style.top) > 600){

      enemy.remove();

      clearInterval(enemyMove);
    }

  },50);
}

setInterval(createEnemy,1500);