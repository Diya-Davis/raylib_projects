const r = require("raylib");
const { WINNING_COMBINATIONS } = require("./constants");
const { drawBoard, updateBoard, resetBoard } = require("./board");

const createGame = function () {
    return {
        mode: null,
        isOver: false,
        currentPlayer: "X",
        winner: null,
    };
};

const drawGame = function (game, board) {
    if (game.mode === null) {
        r.DrawRectangle(140, 30, 300, 70, r.DARKGRAY);
        r.DrawText("TIC TAC TOE", 150, 50, 40, r.WHITE);

        r.DrawRectangle(140, 140, 300, 60, r.DARKGRAY);
        r.DrawText("1 - TWO PLAYERS", 150, 150, 30, r.WHITE);

        r.DrawRectangle(100, 250, 400, 60, r.DARKGRAY);
        r.DrawText("2 - PLAY AGAINST BOT", 110, 260, 30, r.WHITE);

        return;
    }

    r.DrawText("TIC TAC TOE", 150, 50, 40, r.WHITE);

    drawBoard(board);

    if (game.isOver) {
        const message = game.winner ? `${game.winner} WINS!` : "DRAW!";

        const color = game.winner ? r.GREEN : r.YELLOW;

        r.DrawText(message, 250, board.y + board.size + 40, 25, color);
    } else {
        r.DrawText(
            `PLAYER ${game.currentPlayer}'S TURN`,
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
};

const checkWinner = function (board) {
    for (const [a, b, c] of WINNING_COMBINATIONS) {
        if (
            board.cells[a] !== null &&
            board.cells[a] === board.cells[b] &&
            board.cells[b] === board.cells[c]
        ) {
            return board.cells[a];
        }
    }

    return null;
};

const updateGame = function (game, board) {
    if (r.IsKeyPressed(r.KEY_R)) {
        Object.assign(game, createGame());
        resetBoard(board);
        return;
    }

    if (game.mode === null) {
        if (r.IsKeyPressed(r.KEY_ONE)) {
            game.mode = "twoPlayer";
        }

        if (r.IsKeyPressed(r.KEY_TWO)) {
            game.mode = "bot";
        }

        return;
    }

    if (game.isOver) {
        return;
    }

    updateBoard(board);

    if (!r.IsKeyPressed(r.KEY_ENTER)) {
        return;
    }

    const cell = board.selectedCell;

    if (board.cells[cell] !== null) {
        return;
    }

    board.cells[cell] = game.currentPlayer;
    game.winner = checkWinner(board);

    if (game.winner !== null || !board.cells.includes(null)) {
        game.isOver = true;
        return;
    }

    game.currentPlayer = game.currentPlayer === "X" ? "O" : "X";
};

module.exports = {
    createGame,
    drawGame,
    updateGame,
};
