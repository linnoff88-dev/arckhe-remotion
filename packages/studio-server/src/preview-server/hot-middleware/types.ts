import type {webpack} from '@arckhe-remotion/bundler';

export type WebpackStats = ReturnType<webpack.Stats['toJson']>;
