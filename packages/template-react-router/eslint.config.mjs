import { makeConfig } from "@arckhe-remotion/eslint-config-flat";

const conf = makeConfig({
  remotionDir: ["app/remotion/**"],
});

export default [
  {
    ignores: [".react-router", "deploy.mjs"],
  },
  ...conf,
];
