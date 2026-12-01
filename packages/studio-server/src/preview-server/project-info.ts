import type {ProjectInfo} from '@arckhe-remotion/studio-shared';
import {existsSync} from 'node:fs';
import path from 'node:path';

export const getProjectInfo = (
	remotionRoot: string,
	entryPoint: string,
): Promise<ProjectInfo> => {
	const knownPaths = [
		'src/Root.tsx',
		'src/Root.jsx',
		'arckhe-remotion/Root.tsx',
		'arckhe-remotion/Root.jsx',
		'app/arckhe-remotion/Root.tsx',
		'src/Video.tsx',
		'src/Video.jsx',
		'src/arckhe-remotion/Root.tsx',
		'src/arckhe-remotion/Root.jsx',
	];

	const pathsToLookFor = [
		...knownPaths.map((p) => {
			return path.join(remotionRoot, p);
		}),
		path.join(entryPoint, 'Root.tsx'),
		path.join(entryPoint, 'Root.jsx'),
		path.join(entryPoint, 'arckhe-remotion/Root.tsx'),
		path.join(entryPoint, 'arckhe-remotion/Root.jsx'),
	];

	const rootFile = pathsToLookFor.find((p) => existsSync(p)) ?? null;

	return Promise.resolve({
		rootFile,
		relativeRootFile: rootFile ? path.relative(remotionRoot, rootFile) : null,
	});
};
