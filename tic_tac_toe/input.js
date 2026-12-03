const r = require("raylib");

const getInput = function () {
    return {
        up: r.IsKeyPressed(r.KEY_UP),
        down: r.IsKeyPressed(r.KEY_DOWN),
        left: r.IsKeyPressed(r.KEY_LEFT),
        right: r.IsKeyPressed(r.KEY_RIGHT),
        enter: r.IsKeyPressed(r.KEY_ENTER),
        restart: r.IsKeyPressed(r.KEY_R),
        one: r.IsKeyPressed(r.KEY_ONE),
        two: r.IsKeyPressed(r.KEY_TWO),
        escape: r.IsKeyPressed(r.KEY_ESCAPE),
    };
};

module.exports = {
    getInput,
};
