let dino = document.querySelector(".dino");
let obstacle = document.querySelector(".obstacle");
let gameOver = document.querySelector(".gameOver");
let scoreCont = document.querySelector("#scoreCont");
let startBtn = document.querySelector("#startBtn");

let gameStarted = false;
let score = 0;
let cross = true;

let audio = new Audio("music.mp3");
let audiogo = new Audio("gameover.mp3");
audio.pause();
audio.currentTime = 0;

startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    gameOver.innerHTML = "";
    obstacle.classList.remove('obstacleAni'); 
    void obstacle.offsetWidth; 
    obstacle.classList.add('obstacleAni');
    audio.play();
    gameStarted = true;
});

document.onkeydown = function (e) {
    if (!gameStarted) return; // 

    if (e.keyCode == 38) {
        dino.classList.add('animateDino');
        setTimeout(() => {
            dino.classList.remove('animateDino');
        }, 700);
    }
    if (e.keyCode == 39) {
        let dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        if (dinoX < window.innerWidth - 250) {
            dino.style.left = dinoX + 112 + "px";
        }
    }
    if (e.keyCode == 37) {
        let dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        if (dinoX > 0) {
            dino.style.left = (dinoX - 112) + "px";
        }
    }
}

setInterval(() => {
    if (!gameStarted) return;

    let dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
    let dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('top'));

    let ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));
    let oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'));

    let offsetX = Math.abs(dx - ox);
    let offsetY = Math.abs(dy - oy);

    if (offsetX < 73 && offsetY < 52) {
        gameOver.innerHTML = "Game Over - Reload to Play Again";
        obstacle.classList.remove('obstacleAni');
        audiogo.play();
        gameStarted = false; 
        setTimeout(() => {
            audiogo.pause();
            audio.pause();
        }, 1000);
    } else if (offsetX < 145 && cross) {
        score += 1;
        updateScore(score);
        cross = false;
        setTimeout(() => {
            cross = true;
        }, 1000);

        setTimeout(() => {
            let aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
            let newDur = aniDur - 0.1;
            if (newDur > 1.5) {
                obstacle.style.animationDuration = newDur + 's';
            }
        }, 500);
    }
}, 10);

function updateScore(score) {
  scoreCont.innerHTML = "Your Score: " + score;
}
