import {CliInternals} from '@arckhe-remotion/cli';
import type {LogLevel} from '@arckhe-remotion/renderer';
import {getRegions} from '../../api/get-regions';
import {parsedLambdaCli} from '../args';

export const REGIONS_COMMAND = 'regions';

export const regionsCommand = (logLevel: LogLevel) => {
	CliInternals.Log.info(
		{indent: false, logLevel},
		getRegions({
			enabledByDefaultOnly: parsedLambdaCli['default-only'] ?? false,
		}).join(' '),
	);
};
