const r = require("raylib");
function setup(width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
    const screen = { width, height, fps, title };
    const player = {
        x: 250,
        y: 520,
        width: 100,
        height: 20,
        speed: 5,
        color: r.BROWN,
    };
    const ball = { x: 300, y: 100, radius: 15, color: r.RED, speed: 3 };
    const game = { lives: 3, score: 0, targetColor: r.RED };

    return { screen, player, balls: [ball], game };
}

function running() {
    return !r.WindowShouldClose();
}

function draw(world) {
    const { screen, player, balls } = world;
    r.BeginDrawing();
    r.ClearBackground(r.RAYWHITE);
    for (const ball of balls) {
        r.DrawCircle(ball.x, ball.y, ball.radius, ball.color);
    }
    r.DrawRectangle(
        player.x,
        player.y,
        player.width,
        player.height,
        player.color,
    );
    r.EndDrawing();
}

function update(world) {
    const { screen, player, balls, game } = world;
    for (const ball of balls) {
        ball.y += ball.speed;
        if (ball.y + ball.radius >= screen.height) {
            game.lives -= 1;
        }
    }
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    setup,
    running,
    draw,
    teardown,
    update,
};
