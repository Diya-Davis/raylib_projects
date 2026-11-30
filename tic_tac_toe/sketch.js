const r = require("raylib");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);

    const screen = { width, height, fps, title };
    const game = { mode: null, isOver: false };
    const board = {
        cells: Array(9).fill(null),
        x: 150,
        y: 150,
        size: 300,
        cellSize: 100,
        color: r.GRAY,
        selectedCell: 0,
        currentPlayer: "X",
    };
    return { screen, game, board };
};

const running = function () {
    return !r.WindowShouldClose();
};

const drawGrid = function (board) {
    for (let i = 1; i < 3; i++) {
        const position = i * board.cellSize;
        //Vertical Lines
        r.DrawLineEx(
            { x: board.x + position, y: board.y },
            { x: board.x + position, y: board.y + board.size },
            4,
            r.BLACK,
        );
        //Horizontal Lines
        r.DrawLineEx(
            { x: board.x, y: board.y + position },
            { x: board.x + board.size, y: board.y + position },
            4,
            r.BLACK,
        );
    }
};

const drawMenu = function () {
    r.DrawRectangle(140, 30, 300, 70, r.DARKGRAY);
    r.DrawText("TIC TAC TOE", 150, 50, 40, r.WHITE);

    r.DrawRectangle(140, 140, 300, 60, r.DARKGRAY);
    r.DrawText("1 - TWO PLAYERS", 150, 150, 30, r.WHITE);

    r.DrawRectangle(100, 250, 400, 60, r.DARKGRAY);
    r.DrawText("2 - PLAY AGAINST BOT", 110, 260, 30, r.WHITE);
};

const drawBoard = function (board) {
    r.DrawRectangleRounded(
        {
            x: board.x,
            y: board.y,
            width: board.size,
            height: board.size,
        },
        0.1,
        10,
        board.color,
    );
    drawGrid(board);
};

const draw = function (world) {
    const { game, board } = world;
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    if (game.mode === null) {
        drawMenu();
    } else {
        r.DrawText("TIC TAC TOE", 150, 50, 40, r.WHITE);
        drawBoard(board);
    }
    r.EndDrawing();
};

const update = function (world) {
    const { game } = world;
    if (r.IsKeyPressed(r.KEY_ONE)) {
        game.mode = "twoPlayer";
    }
    if (r.IsKeyPressed(r.KEY_TWO)) {
        game.mode = "bot";
    }
};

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
