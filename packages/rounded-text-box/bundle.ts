import {buildPackage} from '../.monorepo/builder';

await buildPackage({
	formats: {
		cjs: 'build',
		esm: 'build',
	},
	external: ['@arckhe-remotion/layout-utils', '@arckhe-remotion/paths'],
	entrypoints: [
		{
			path: 'src/index.ts',
			target: 'node',
		},
	],
});
