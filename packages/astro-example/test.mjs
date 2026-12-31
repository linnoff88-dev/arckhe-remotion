import assert from "assert";
import { interpolate } from "remotion";
import { Player } from "@arckhe-remotion/player";
import { VERSION } from "remotion/version";
import { enableSkia } from "@arckhe-remotion/skia/enable";
import { Trail } from "@arckhe-remotion/motion-blur";
import { ThreeCanvas } from "@arckhe-remotion/three";
import { TransitionSeries } from "@arckhe-remotion/transitions";
import { Gif } from "@arckhe-remotion/gif";

const val = interpolate(1, [0, 1], [0, 100]);

assert(val === 100);
assert(Boolean(Player));
assert(typeof VERSION === "string");
assert(Boolean(enableSkia));
assert(Boolean(Gif));
assert(Boolean(ThreeCanvas));
assert(Boolean(Trail));
assert(Boolean(TransitionSeries));

console.log("ESM works!");
