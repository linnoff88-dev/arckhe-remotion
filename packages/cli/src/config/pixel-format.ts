import type {PixelFormat} from '@arckhe-remotion/renderer';
import {RenderInternals} from '@arckhe-remotion/renderer';

let currentPixelFormat: PixelFormat = RenderInternals.DEFAULT_PIXEL_FORMAT;

export const setPixelFormat = (format: PixelFormat) => {
	if (!RenderInternals.validPixelFormats.includes(format)) {
		throw new TypeError(`Value ${format} is not valid as a pixel format.`);
	}

	currentPixelFormat = format;
};

export const getPixelFormat = () => {
	return currentPixelFormat;
};
