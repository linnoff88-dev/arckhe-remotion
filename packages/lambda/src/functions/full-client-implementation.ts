import {bundle} from '@arckhe-remotion/bundler';
import type {AwsProvider} from '@arckhe-remotion/lambda-client';
import type {FullClientSpecifics} from '@arckhe-remotion/serverless';
import {createFunction} from '../api/create-function';
import {uploadDir} from '../api/upload-dir';
import {readDirectory} from '../shared/read-dir';

export const awsFullClientSpecifics: FullClientSpecifics<AwsProvider> = {
	bundleSite: bundle,
	id: '__remotion_full_client_specifics',
	readDirectory,
	uploadDir,
	createFunction,
};
