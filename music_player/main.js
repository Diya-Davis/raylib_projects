const sketch = require("./sketch");

const loop = function (world) {
    while (sketch.running()) {
        sketch.draw(world);
        sketch.update(world);
    }
};

const main = function () {
    const world = sketch.setup(900, 900, "Music Player", 60);
    loop(world);
    sketch.teardown();
};

main();
