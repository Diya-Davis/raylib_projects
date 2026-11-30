const r = require("raylib");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);

    const screen = { width, height, fps, title };
    const game = { mode: null };
    return { screen, game };
};

const running = function () {
    return !r.WindowShouldClose();
};

function drawMenu() {
    r.DrawRectangle(140, 30, 300, 70, r.DARKGRAY);
    r.DrawText("TIC TAC TOE", 150, 50, 40, r.WHITE);

    r.DrawRectangle(140, 140, 300, 60, r.DARKGRAY);
    r.DrawText("1 - TWO PLAYERS", 150, 150, 30, r.WHITE);

    r.DrawRectangle(100, 250, 400, 60, r.DARKGRAY);
    r.DrawText("2 - PLAY AGAINST BOT", 110, 260, 30, r.WHITE);
}

const draw = function (world) {
    const { screen, game } = world;
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    if (game.mode === null) {
        drawMenu();
    }
    r.EndDrawing();
};
const update = function (world) {};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    running,
    draw,
    teardown,
    update,
};
