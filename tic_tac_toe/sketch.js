const r = require("raylib");

const { createGame } = require("./game");
const { createBoard, drawBoard } = require("./board");
const { drawMenu } = require("./states");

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
    const { board } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawMenu(board);
    r.EndDrawing();
};

//const update = function (world) {
//    const { game, board } = world;
//    updateGame(game, board);
//};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    running,
    draw,
    //update,
    teardown,
};
