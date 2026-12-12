const { WINNING_COMBINATIONS } = require("./constants");
const createGame = () => {
    return {
        state: "MENU",
        mode: null,
        winner: null,
        isOver: false,
        selectedOption: 0,
        players: [
            {
                name: "",
                icon: "X",
            },
            {
                name: "",
                icon: "O",
            },
        ],
    };
};

const checkWinner = (board) => {
    for (const combination of WINNING_COMBINATIONS) {
        const [a, b, c] = combination;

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

const restartGame = (game) => {
    game.currentPlayer = "X";
    game.winner = null;
    game.isOver = false;
};

module.exports = {
    createGame,
    restartGame,
    checkWinner,
};
