const assert = require("assert");
const { interpolate } = require("remotion");
const { Player } = require("@arckhe-remotion/player");
const { VERSION } = require("arckhe-remotion/version");
const { enableSkia } = require("@arckhe-remotion/skia/enable");
const { Gif } = require("@arckhe-remotion/gif");
const { CameraMotionBlur } = require("@arckhe-remotion/motion-blur");
const { ThreeCanvas } = require("@arckhe-remotion/three");

const val = interpolate(1, [0, 1], [0, 100]);

assert(val === 100);
assert(Boolean(Player));
assert(typeof VERSION === "string");
assert(Boolean(enableSkia));
assert(Boolean(Gif));
assert(Boolean(CameraMotionBlur));
assert(Boolean(ThreeCanvas));

console.log("ESM Wallaby works!");
