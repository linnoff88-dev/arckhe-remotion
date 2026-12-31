import {enableScss} from '@arckhe-remotion/enable-scss';
import {enableSkia} from '@arckhe-remotion/skia/enable';
import {enableTailwind} from '@arckhe-remotion/tailwind-v4';

import path from 'node:path';

const WEBPACK_OR_ESBUILD = 'esbuild';

const resolveCwd = (p) => {
	return require.resolve(p, {
		paths: [path.join(process.cwd(), 'node_modules')],
	});
};

// this is so the studio live reloads when the CJS modules are changed
// probably a bad idea and we should slowly get rid of the ones which compile MJS with turbo
const aliases = {
	'@arckhe-remotion/gif': resolveCwd('@arckhe-remotion/gif'),
	'@arckhe-remotion/layout-utils': resolveCwd('@arckhe-remotion/layout-utils'),
	'@arckhe-remotion/lottie': resolveCwd('@arckhe-remotion/lottie'),
	'@arckhe-remotion/media-utils': resolveCwd('@arckhe-remotion/media-utils'),
	'@arckhe-remotion/motion-blur': resolveCwd('@arckhe-remotion/motion-blur'),
	'@arckhe-remotion/noise': resolveCwd('@arckhe-remotion/noise'),
	'@arckhe-remotion/paths': resolveCwd('@arckhe-remotion/paths'),
	'@arckhe-remotion/fonts': resolveCwd('@arckhe-remotion/fonts'),
	'@arckhe-remotion/player': resolveCwd('@arckhe-remotion/player'),
	'@arckhe-remotion/preload': resolveCwd('@arckhe-remotion/preload'),
	'@arckhe-remotion/rive': resolveCwd('@arckhe-remotion/rive'),
	'@arckhe-remotion/shapes': resolveCwd('@arckhe-remotion/shapes'),
	'@arckhe-remotion/animated-emoji': resolveCwd('@arckhe-remotion/animated-emoji'),
	'@arckhe-remotion/skia': resolveCwd('@arckhe-remotion/skia'),
	'@arckhe-remotion/three': resolveCwd('@arckhe-remotion/three'),
	'@arckhe-remotion/transitions/fade': resolveCwd('@arckhe-remotion/transitions/fade'),
	'@arckhe-remotion/transitions/slide': resolveCwd('@arckhe-remotion/transitions/slide'),
	'@arckhe-remotion/transitions/flip': resolveCwd('@arckhe-remotion/transitions/flip'),
	'@arckhe-remotion/transitions/clock-wipe': resolveCwd(
		'@arckhe-remotion/transitions/clock-wipe',
	),
	'@arckhe-remotion/transitions/wipe': resolveCwd('@arckhe-remotion/transitions/wipe'),
	'@arckhe-remotion/transitions': resolveCwd('@arckhe-remotion/transitions'),
	'@arckhe-remotion/zod-types': resolveCwd('@arckhe-remotion/zod-types'),
};

/**
 * @typedef {import('@arckhe-remotion/bundler').WebpackOverrideFn} WebpackOverrideFn
 */
export const webpackOverride = (currentConfiguration) => {
	const replaced = (() => {
		if (WEBPACK_OR_ESBUILD === 'webpack') {
			const {replaceLoadersWithBabel} = require(
				path.join(
					// eslint-disable-next-line no-undef
					process.cwd(),
					'..',
					'..',
					'example',
					'node_modules',
					'@arckhe-remotion/babel-loader',
				),
			);
			return replaceLoadersWithBabel(currentConfiguration);
		}

		return currentConfiguration;
	})();
	return enableScss(
		enableSkia(
			enableTailwind({
				...replaced,
				module: {
					...replaced.module,
					rules: [
						...(replaced.module?.rules ?? []),
						{
							test: /\.mdx?$/,
							use: [
								{
									loader: '@mdx-js/loader',
									options: {},
								},
							],
						},
					],
				},
				resolve: {
					...replaced.resolve,
					alias: {
						...replaced.resolve.alias,
						// eslint-disable-next-line no-undef
						lib: path.join(process.cwd(), 'src', 'lib'),

						// ES Modules need to be generated with `pnpm build` in every package
						// So if you just make a change while you run `pnpm watch`, you don't see the difference
						// which is confusing for contributors
						...aliases,
					},
				},
			}),
		),
	);
};
