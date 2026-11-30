const r = require("raylib");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);

    const screen = { width, height, fps, title };
    const game = {
        mode: null,
        isOver: false,
        currentPlayer: "X",
        winner: null,
    };
    const board = {
        cells: Array(9).fill(null),
        x: 150,
        y: 150,
        size: 300,
        cellSize: 100,
        color: r.GRAY,
        selectedCell: 0,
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

const drawSelection = function (board) {
    const row = Math.floor(board.selectedCell / 3);
    const col = board.selectedCell % 3;

    r.DrawRectangleLinesEx(
        {
            x: board.x + col * board.cellSize,
            y: board.y + row * board.cellSize,
            width: board.cellSize,
            height: board.cellSize,
        },
        4,
        r.SKYBLUE,
    );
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
        if (!game.isOver) {
            drawSelection(board);
        }
    }
    r.EndDrawing();
};

const checkWinner = function (board) {
    const cells = board.cells;
    winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (cells[a] !== null && cells[a] === cells[b] && cells[c]) {
            return (winner = cells[a]);
        }
    }
    return null;
};

const update = function (world) {
    const { game, board } = world;
    if (r.IsKeyPressed(r.KEY_ONE)) {
        game.mode = "twoPlayer";
    }
    if (r.IsKeyPressed(r.KEY_TWO)) {
        game.mode = "bot";
    }
    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        if (board.selectedCell % 3 < 2) {
            board.selectedCell++;
        }
    }
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        if (board.selectedCell % 3 > 0) {
            board.selectedCell--;
        }
    }
    if (r.IsKeyPressed(r.KEY_DOWN)) {
        if (board.selectedCell < 6) {
            board.selectedCell += 3;
        }
    }
    if (r.IsKeyPressed(r.KEY_UP)) {
        if (board.selectedCell >= 3) {
            board.selectedCell -= 3;
        }
    }
    if (r.IsKeyPressed(r.KEY_ENTER)) {
        if (board.cells[board.selectedCell] === null) {
            board.cells[board.selectedCell] = game.currentPlayer;
            const winner = checkWinner(board);
            if (winner !== null) {
                game.winner = winner;
                game.isOver = true;
            }
        }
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
