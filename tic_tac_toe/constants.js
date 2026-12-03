const r = require("raylib");

const STATES = {
    0: "TWO_PLAYER",
    1: "BOT",
    2: "GAME_OVER",
    3: "MENU",
};

const COLORS = {
    BACKGROUND: r.RAYWHITE,
    BOARD: r.GRAY,
    X: r.RED,
    O: r.BLUE,
    SELECTED: r.YELLOW,
};

module.exports = {
    STATES,
    COLORS,
};
