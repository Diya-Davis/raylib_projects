const r = require("raylib");
const { GRID_SIZE, CELL_SIZE } = require("./constants");

const createBoard = function () {
    return {
        cells: Array(9).fill(null),
        x: 150,
        y: 150,
        size: GRID_SIZE * CELL_SIZE,
        cellSize: CELL_SIZE,
        color: r.GRAY,
        selectedCell: 0,
    };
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

    for (let i = 1; i < GRID_SIZE; i++) {
        const position = i * board.cellSize;

        r.DrawLineEx(
            { x: board.x + position, y: board.y },
            { x: board.x + position, y: board.y + board.size },
            4,
            r.BLACK,
        );

        r.DrawLineEx(
            { x: board.x, y: board.y + position },
            { x: board.x + board.size, y: board.y + position },
            4,
            r.BLACK,
        );
    }

    drawSymbols(board);
    drawSelection(board);
};

const drawSymbols = function (board) {
    for (let i = 0; i < board.cells.length; i++) {
        if (board.cells[i] === null) {
            continue;
        }

        const row = Math.floor(i / GRID_SIZE);
        const col = i % GRID_SIZE;

        const x = board.x + col * board.cellSize + 20;
        const y = board.y + row * board.cellSize;

        const color = board.cells[i] === "X" ? r.DARKBLUE : r.DARKPURPLE;

        r.DrawText(board.cells[i], x, y, 100, color);
    }
};

const drawSelection = function (board) {
    const row = Math.floor(board.selectedCell / GRID_SIZE);
    const col = board.selectedCell % GRID_SIZE;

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

const updateBoard = function (board) {
    const cell = board.selectedCell;

    if (r.IsKeyPressed(r.KEY_RIGHT) && cell % GRID_SIZE < 2) {
        board.selectedCell++;
    }

    if (r.IsKeyPressed(r.KEY_LEFT) && cell % GRID_SIZE > 0) {
        board.selectedCell--;
    }

    if (r.IsKeyPressed(r.KEY_DOWN) && cell < 6) {
        board.selectedCell += GRID_SIZE;
    }

    if (r.IsKeyPressed(r.KEY_UP) && cell >= 3) {
        board.selectedCell -= GRID_SIZE;
    }
};

const resetBoard = function (board) {
    board.cells = Array(9).fill(null);
    board.selectedCell = 0;
};

module.exports = {
    createBoard,
    drawBoard,
    updateBoard,
    resetBoard,
};
