const GRID_SIZE = 3;
const CELL_SIZE = 100;

const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

module.exports = {
    GRID_SIZE,
    CELL_SIZE,
    WINNING_COMBINATIONS,
};
