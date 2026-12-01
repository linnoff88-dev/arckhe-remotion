import type {
	RestartStudioRequest,
	RestartStudioResponse,
} from '@arckhe-remotion/studio-shared';
import type {ApiHandler} from '../api-types';
import {signalRestart} from '../close-and-restart';

export const handleRestartStudio: ApiHandler<
	RestartStudioRequest,
	RestartStudioResponse
> = () => {
	signalRestart();

	return Promise.resolve({});
};
