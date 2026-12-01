import type {Browser} from '@arckhe-remotion/renderer';

const currentBrowser: Browser | null = null;

export const getBrowser = () => {
	return currentBrowser;
};
