const r = require("raylib");
const { STATES } = require("./constants");
const { getInput } = require("./input");
const { drawBoard } = require("./board");
const { checkWinner } = require("./game");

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

const drawTwoPlayer = (game, board) => {
    r.DrawText("TWO PLAYER", 200, 50, 30, r.WHITE);
    r.DrawText("PRESS-[R] TO RESTART", 170, 530, 20, r.WHITE);
    if (game.isOver) {
        if (game.winner === null) {
            r.DrawText(`DRAW, TRY AGAIN!`, 170, 500, 30, r.YELLOW);
        } else {
            r.DrawText(`${game.winner} WINS!`, 240, 500, 30, r.GREEN);
        }
    }
    drawBoard(board);
};

const updateTwoPlayer = (game, board) => {
    const input = getInput();
    if (game.isOver) {
        return;
    }
    if (input.restart) {
        game.state = STATES[3];
        return;
    }
    if (input.right && board.selectedCell % 3 < 2) {
        board.selectedCell++;
    }
    if (input.left && board.selectedCell % 3 > 0) {
        board.selectedCell--;
    }
    if (input.down && board.selectedCell < 6) {
        board.selectedCell += 3;
    }

    if (input.up && board.selectedCell >= 3) {
        board.selectedCell -= 3;
    }
    if (!board.cells.includes(null)) {
        game.isOver = true;
    }
    if (input.enter && board.cells[board.selectedCell] === null) {
        board.cells[board.selectedCell] = board.currentPlayer;
        const winner = checkWinner(board);
        if (winner !== null) {
            game.winner = winner;
            game.isOver = true;
        } else {
            board.currentPlayer = board.currentPlayer === "X" ? "O" : "X";
        }
    }
};

module.exports = {
    changeState,
    drawMenu,
    updateMenu,
    drawTwoPlayer,
    updateTwoPlayer,
};
