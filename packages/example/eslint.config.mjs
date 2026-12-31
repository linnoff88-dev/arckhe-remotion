import {config} from '@arckhe-remotion/eslint-config-flat';

export default [
	...config,
	{
		ignores: ['**/webpack-override.mjs'],
	},
];
