const createGame = function () {
    return {
        state: "MENU",
        mode: null,
        currentPlayer: "X",
        winner: null,
        isOver: false,
        selectedOption: 0,
    };
};

const restartGame = function (game) {
    game.currentPlayer = "X";
    game.winner = null;
    game.isOver = false;
};

module.exports = {
    createGame,
    restartGame,
};
