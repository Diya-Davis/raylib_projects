const r = require("raylib");

const STATES = {
    0: "TWO_PLAYER",
    1: "BOT",
    2: "GAME_OVER",
    3: "MENU",
    4: "PLAYER_SETUP",
};

const COLORS = {
    BACKGROUND: r.RAYWHITE,
    BOARD: r.GRAY,
    X: r.RED,
    O: r.BLUE,
    SELECTED: r.YELLOW,
};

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
    STATES,
    COLORS,
    WINNING_COMBINATIONS,
};
