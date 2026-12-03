const r = require("raylib");
const { COLORS } = require("./constants");

const createBoard = () => {
    return {
        cells: Array(9).fill(null),
        x: 150,
        y: 150,
        size: 300,
        cellSize: 100,
        selectedCell: 0,
        currentPlayer: "X",
    };
};

const drawSelection = (board) => {
    const row = Math.floor(board.selectedCell / 3);
    const col = board.selectedCell % 3;
    const x = board.x + col * board.cellSize;
    const y = board.y + row * board.cellSize;
    const color = board.currentPlayer === "X" ? r.GREEN : r.RED;
    r.DrawRectangleLines(x, y, board.cellSize, board.cellSize, color);
};

const drawBoard = (board) => {
    for (let i = 1; i < 3; i++) {
        let x = board.x + i * board.cellSize;

        r.DrawLine(x, board.y, x, board.y + board.size, COLORS.BOARD);
    }
    for (let i = 1; i < 3; i++) {
        let y = board.y + i * board.cellSize;

        r.DrawLine(board.x, y, board.x + board.size, y, COLORS.BOARD);
    }
    drawSelection(board);
    board.cells.forEach((cell, index) => {
        if (cell !== null) {
            const row = Math.floor(index / 3);
            const col = index % 3;
            const x = board.x + col * board.cellSize + 30;
            const y = board.y + row * board.cellSize + 20;
            const color = cell === "X" ? r.GREEN : r.RED;
            r.DrawText(cell, x, y, 60, color);
        }
    });
};

module.exports = {
    createBoard,
    drawBoard,
};
