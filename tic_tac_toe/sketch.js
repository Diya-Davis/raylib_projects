const r = require("raylib");

const { createGame } = require("./game");
const { createBoard, drawBoard } = require("./board");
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
    if (game.state === STATES[3]) {
        s.drawMenu(game);
    }
    if (game.state === STATES[0]) {
        s.drawTwoPlayer(board);
    }
    //if (game.state === STATES[1]) {
    //    updateBot(game);
    //}
    //if (game.state === STATES[2]) {
    //    updateGameOver(game);
    //
    r.EndDrawing();
};

const update = function (world) {
    const { game, board } = world;
    if (game.state === STATES[3]) {
        s.updateMenu(game);
    }
    if (game.state === STATES[0]) {
        s.updateTwoPlayer(board);
    }
    //if (game.state === STATES[1]) {
    //    updateBot(game);
    //}
    //if (game.state === STATES[2]) {
    //    updateGameOver(game);
    //}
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
