const r = require("raylib");
const { STATES } = require("./constants");
const { getInput } = require("./input");

const changeState = (game, newState) => {
    game.state = newState;
};

const drawOption = (option, index, selectedOption) => {
    const color = index === selectedOption ? r.BLUE : r.GRAY;
    r.DrawRectangle(150, 210 + index * 80, 300, 50, color);
    r.DrawText(option, 160, 220 + index * 80, 25, r.WHITE);
};

const drawMenu = (game) => {
    const options = ["Two Player", "Play with Bot", "Exit"];
    r.DrawText("TIC TAC TOE", 150, 100, 40, r.WHITE);
    options.forEach((option, index) => {
        drawOption(option, index, game.selectedOption);
    });
};

const updateMenu = (game) => {
    const input = getInput();
    if (input.up) {
        game.selectedOption = (game.selectedOption + 2) % 3;
    }
    if (input.down) {
        game.selectedOption = (game.selectedOption + 1) % 3;
    }
    if (input.enter) {
        changeState(game, STATES[game.selectedOption]);
    }
};

module.exports = {
    changeState,
    drawMenu,
    updateMenu,
};
