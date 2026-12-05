const r = require("raylib");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);

    const screen = { width, height, fps, title };

    const board = {
        cells: Array(9).fill(null),
        x: (width - 300) / 2,
        y: (height - 300) / 2,
        size: 300,
        cellSize: 100,
        color: { r: 255, g: 255, b: 255, a: 150 },
        selectedCell: 0,
        currentPlayer: "X",
    };

    const game = {
        gameMode: null,
        winner: null,
        gameOver: false,
    };

    return { screen, board, game };
};

const running = function () {
    return !r.WindowShouldClose();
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

    for (let i = 1; i < 3; i++) {
        const position = i * board.cellSize;

        r.DrawLineEx(
            { x: board.x + position, y: board.y },
            { x: board.x + position, y: board.y + board.size },
            4,
            r.DARKBLUE,
        );

        r.DrawLineEx(
            { x: board.x, y: board.y + position },
            { x: board.x + board.size, y: board.y + position },
            4,
            r.DARKBLUE,
        );
    }
};

const checkWinner = function (board) {
    const cells = board.cells;

    const winningCombinations = [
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

        if (
            cells[a] !== null &&
            cells[a] === cells[b] &&
            cells[b] === cells[c]
        ) {
            return cells[a];
        }
    }

    return null;
};

const drawSymbols = function (board) {
    for (let i = 0; i < board.cells.length; i++) {
        if (board.cells[i] !== null) {
            const row = Math.floor(i / 3);
            const col = i % 3;

            const x = board.x + col * board.cellSize + 30;
            const y = board.y + row * board.cellSize + 20;

            r.DrawText(
                board.cells[i],
                x,
                y,
                60,
                board.cells[i] === "X" ? r.DARKBLUE : r.DARKPURPLE,
            );
        }
    }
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
        r.PINK,
    );
};

const draw = function (world) {
    const { board, game } = world;

    r.BeginDrawing();
    r.ClearBackground(r.DARKBLUE);

    if (game.gameMode === null) {
        r.DrawRectangle(140, 30, 300, 70, r.WHITE);
        r.DrawText("TIC TAC TOE", 150, 50, 40, r.SKYBLUE);

        r.DrawRectangle(140, 140, 300, 60, r.WHITE);
        r.DrawText("1 - TWO PLAYERS", 150, 150, 30, r.DARKBLUE);

        r.DrawRectangle(140, 250, 400, 60, r.WHITE);
        r.DrawText("2 - PLAY AGAINST BOT", 150, 260, 30, r.DARKBLUE);
    } else {
        r.DrawText("TIC TAC TOE", 150, 50, 40, r.SKYBLUE);

        drawBoard(board);
        drawSymbols(board);

        if (!game.gameOver) {
            drawSelection(board);
        }

        if (game.gameOver) {
            if (game.winner !== null) {
                r.DrawText(
                    `${game.winner} WINS!`,
                    250,
                    board.y + board.size + 40,
                    25,
                    r.GREEN,
                );
            } else {
                r.DrawText(
                    "DRAW!",
                    250,
                    board.y + board.size + 40,
                    25,
                    r.YELLOW,
                );
            }
        } else {
            r.DrawText(
                `PLAYER ${board.currentPlayer}'S TURN`,
                200,
                board.y + board.size + 40,
                20,
                r.WHITE,
            );
        }

        r.DrawText(
            "PRESS R FOR RESTART",
            180,
            board.y + board.size + 80,
            20,
            r.WHITE,
        );
    }

    r.EndDrawing();
};
const update = function (world) {
    const { board, game } = world;

    if (r.IsKeyPressed(r.KEY_R)) {
        game.gameMode = null;
        game.winner = null;
        game.gameOver = false;

        board.cells = Array(9).fill(null);
        board.currentPlayer = "X";
        board.selectedCell = 0;

        return;
    }

    if (game.gameMode === null) {
        if (r.IsKeyPressed(r.KEY_ONE)) {
            game.gameMode = "twoPlayer";
        }

        if (r.IsKeyPressed(r.KEY_TWO)) {
            game.gameMode = "bot";
        }

        return;
    }

    if (game.gameOver) {
        return;
    }

    if (game.gameMode === "bot" && board.currentPlayer === "O") {
        const emptyCells = [];

        for (let i = 0; i < board.cells.length; i++) {
            if (board.cells[i] === null) {
                emptyCells.push(i);
            }
        }

        if (emptyCells.length > 0) {
            const randomIndex = Math.floor(Math.random() * emptyCells.length);

            board.selectedCell = emptyCells[randomIndex];
            board.cells[board.selectedCell] = "O";

            const winner = checkWinner(board);

            if (winner !== null) {
                game.winner = winner;
                game.gameOver = true;
            } else if (!board.cells.includes(null)) {
                game.gameOver = true;
            } else {
                board.currentPlayer = "X";
            }
        }

        return;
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
            board.cells[board.selectedCell] = board.currentPlayer;

            const winner = checkWinner(board);

            if (winner !== null) {
                game.winner = winner;
                game.gameOver = true;
            } else if (!board.cells.includes(null)) {
                game.gameOver = true;
            } else {
                board.currentPlayer = board.currentPlayer === "X" ? "O" : "X";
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
