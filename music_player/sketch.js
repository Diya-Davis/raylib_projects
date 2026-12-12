const r = require("raylib");

const setup = function (width, height, title, fps) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
    const screen = { width, height, title, fps };
    return { screen };
};

const running = function () {
    return !r.WindowShouldClose();
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    r.EndDrawing();
};

const update = function (world) {};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    running,
    draw,
    update,
    teardown,
};
