const r = require("raylib");
const { getInput } = require("./input");
const { createGame } = require("./game");
const { createBoard } = require("./board");
const s = require("./states");
const { STATES } = require("./constants");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
    return {
        game: createGame(),
        board: createBoard(),
    };
};

const running = function () {
    return !r.WindowShouldClose();
};

const draw = function (world) {
    const { board, game } = world;
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    switch (game.state) {
        case STATES[3]:
            s.drawMenu(game);
            break;
        case STATES[0]:
            s.drawTwoPlayer(game, board);
            break;
    }
    r.EndDrawing();
};

const update = function (world) {
    const { game, board } = world;
    const input = getInput();
    if (input.restart) {
        Object.assign(game, createGame());
        Object.assign(board, createBoard());
        game.state = STATES[3];
        return;
    }
    switch (game.state) {
        case STATES[3]:
            s.updateMenu(game);
            break;
        case STATES[0]:
            s.updateTwoPlayer(game, board);
            break;
    }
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
