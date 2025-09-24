const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ✅ Set canvas responsive to screen
canvas.width = window.innerWidth * 0.9;
canvas.height = window.innerHeight * 0.9;

// ✅ Block (player)
let block = {
    x: 50,
    y: canvas.height / 2,
    width: canvas.width * 0.05,
    height: canvas.height * 0.05,
    gravity: canvas.height * 0.0012,
    lift: -canvas.height * 0.025,
    velocity: 0
};

// ✅ Pipes and game variables
let pipes = [];
let frame = 0;
let score = 0;
let gameIsOver = false;

// ✅ Handle key presses
document.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp") {
        block.velocity = block.lift;
    }
});

// ✅ Draw the block
function drawBlock() {
    ctx.fillStyle = "red";
    ctx.fillRect(block.x, block.y, block.width, block.height);
}

// ✅ Draw the pipes
function drawPipes() {
    ctx.fillStyle = "green";
    pipes.forEach(pipe => {
        // Move pipes
        pipe.x -= 2;

        // Draw top pipe
        ctx.fillRect(pipe.x, 0, pipe.width, pipe.top);

        // Draw bottom pipe
        ctx.fillRect(
            pipe.x,
            canvas.height - pipe.bottom,
            pipe.width,
            pipe.bottom
        );

        // Collision detection
        if (
            block.x < pipe.x + pipe.width &&
            block.x + block.width > pipe.x &&
            (block.y < pipe.top ||
             block.y + block.height > canvas.height - pipe.bottom)
        ) {
            gameOver();
        }

        // Score system
        if (!pipe.passed && pipe.x + pipe.width < block.x) {
            score++;
            pipe.passed = true;
        }
    });

    // Remove offscreen pipes
    pipes = pipes.filter(pipe => pipe.x + pipe.width > 0);

    // Generate new pipes
    if (frame % 90 === 0) {
        let top = Math.random() * (canvas.height / 2);
        let gap = canvas.height * 0.3; // ✅ gap size (make larger if too hard)
        let pipeWidth = canvas.width * 0.08;
        pipes.push({
            x: canvas.width,
            width: pipeWidth,
            top: top,
            bottom: canvas.height - top - gap,
            passed: false
        });
    }
}

// ✅ Draw score
function drawScore() {
    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 20, 30);
}

// ✅ Game loop
function gameLoop() {
    if (gameIsOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update block physics
    block.velocity += block.gravity;
    block.y += block.velocity;

    // Prevent block from falling through floor or ceiling
    if (block.y + block.height > canvas.height) {
        block.y = canvas.height - block.height;
        block.velocity = 0;
    }
    if (block.y < 0) {
        block.y = 0;
        block.velocity = 0;
    }

    // Draw everything
    drawBlock();
    drawPipes();
    drawScore();

    frame++;
    requestAnimationFrame(gameLoop);
}

// ✅ Game over + restart
function gameOver() {
    if (gameIsOver) return;
    gameIsOver = true;

    ctx.fillStyle = "black";
    ctx.font = "40px Arial";
    ctx.fillText("Game Over!", canvas.width / 2 - 100, canvas.height / 2 - 20);
    ctx.font = "20px Arial";
    ctx.fillText("Final Score: " + score, canvas.width / 2 - 60, canvas.height / 2 + 20);

    setTimeout(() => {
        if (confirm("Restart Game?")) {
            resetGame();
            gameLoop();
        }
    }, 100);
}

// ✅ Reset function
function resetGame() {
    block.x = 50;
    block.y = canvas.height / 2;
    block.velocity = 0;
    block.width = canvas.width * 0.05;
    block.height = canvas.height * 0.05;
    block.gravity = canvas.height * 0.0012;
    block.lift = -canvas.height * 0.025;

    pipes = [];
    frame = 0;
    score = 0;
    gameIsOver = false;
}

// ✅ Start game
gameLoop();
