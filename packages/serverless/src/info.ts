import type {
	CloudProvider,
	ServerlessPayload,
} from '@arckhe-remotion/serverless-client';
import {ServerlessRoutines, VERSION} from '@arckhe-remotion/serverless-client';

export const infoHandler = <Provider extends CloudProvider>(
	serverlessParams: ServerlessPayload<Provider>,
) => {
	if (serverlessParams.type !== ServerlessRoutines.info) {
		throw new TypeError('Expected info type');
	}

	const returnValue = {
		version: VERSION,
		type: 'success' as const,
	};

	return Promise.resolve(returnValue);
};
