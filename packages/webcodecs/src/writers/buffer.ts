import type {MediaParserInternalTypes} from '@arckhe-remotion/media-parser';
import {createContent} from './buffer-implementation/writer';

export const bufferWriter: MediaParserInternalTypes['WriterInterface'] = {
	createContent,
};
