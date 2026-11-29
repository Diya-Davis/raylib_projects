const sketch = require("./sketch");

function loop(world) {
    while (sketch.running()) {
        sketch.draw(world);
        sketch.update(world);
    }
}

function main() {
    const world = sketch.setup(600, 600, "Catch the color", 60);
    loop(world);
    sketch.teardown();
}

main();
