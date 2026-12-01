import {buildPackage} from '../.monorepo/builder';

const external = [
	'react',
	'remotion',
	'react-dom',
	'react',
	'@arckhe-remotion/media-utils',
	'@arckhe-remotion/studio-shared',
	'@arckhe-remotion/zod-types',
	'@arckhe-remotion/renderer',
	'@arckhe-remotion/player',
	'@arckhe-remotion/renderer/client',
	'@arckhe-remotion/renderer/pure',
	'@arckhe-remotion/web-renderer',
	'@arckhe-remotion/renderer/error-handling',
	'source-map',
	'zod',
	'arckhe-remotion/no-react',
	'react/jsx-runtime',
];

await buildPackage({
	formats: {
		esm: 'build',
		cjs: 'use-tsc',
	},
	external,
	entrypoints: [
		{
			path: 'src/index.ts',
			target: 'browser',
		},
		{
			path: 'src/renderEntry.tsx',
			target: 'browser',
			splitting: true,
		},
		{
			path: 'src/internals.ts',
			target: 'browser',
		},
		{
			path: 'src/previewEntry.tsx',
			target: 'browser',
		},
	],
});
