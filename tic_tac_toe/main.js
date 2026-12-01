const sketch = require("./sketch");

const loop = function (world) {
    while (sketch.running()) {
        sketch.draw(world);
        sketch.update(world);
    }
};

const main = function () {
    const world = sketch.setup(600, 600, "Tic Tac Toe", 60);
    loop(world);
    sketch.teardown();
};

main();
