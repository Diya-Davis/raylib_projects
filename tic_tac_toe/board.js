const r = require("raylib");
const { COLORS } = require("./constants");

const createBoard = function () {
    return {
        cells: Array(9).fill(null),
        x: 150,
        y: 150,
        size: 300,
        cellSize: 100,
        selectedCell: 0,
    };
};

const drawBoard = function (board) {
    for (let i = 1; i < 3; i++) {
        let x = board.x + i * board.cellSize;

        r.DrawLine(x, board.y, x, board.y + board.size, COLORS.BOARD);
    }
    for (let i = 1; i < 3; i++) {
        let y = board.y + i * board.cellSize;

        r.DrawLine(board.x, y, board.x + board.size, y, COLORS.BOARD);
    }
};

module.exports = {
    createBoard,
    drawBoard,
};
