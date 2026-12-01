import type {
	SubscribeToFileExistenceRequest,
	SubscribeToFileExistenceResponse,
} from '@arckhe-remotion/studio-shared';
import type {ApiHandler} from '../api-types';
import {subscribeToFileExistenceWatchers} from '../file-existence-watchers';

export const subscribeToFileExistence: ApiHandler<
	SubscribeToFileExistenceRequest,
	SubscribeToFileExistenceResponse
> = ({input: {file, clientId}, remotionRoot}) => {
	const {exists} = subscribeToFileExistenceWatchers({
		file,
		remotionRoot,
		clientId,
	});

	return Promise.resolve({exists});
};
