import {RenderInternals} from '@arckhe-remotion/renderer';
import path from 'node:path';

export const convertEntryPointToServeUrl = (entryPoint: string) => {
	const fullPath = RenderInternals.isServeUrl(entryPoint)
		? entryPoint
		: path.resolve(process.cwd(), entryPoint);

	return fullPath;
};
