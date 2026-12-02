const r = require("raylib");
const { createBoard } = require("./board");
const { createGame, drawGame, updateGame } = require("./game");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);

    return {
        screen: { width, height, title, fps },
        game: createGame(),
        board: createBoard(),
    };
};

const running = function () {
    return !r.WindowShouldClose();
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawGame(world.game, world.board);
    r.EndDrawing();
};

const update = function (world) {
    updateGame(world.game, world.board);
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    running,
    draw,
    update,
    teardown,
};
