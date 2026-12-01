import deterministicRandomness from './rules/deterministic-randomness';
import evenDimensions from './rules/even-dimensions';
import noBackgroundImage from './rules/no-background-image';
import durationInFrames from './rules/no-duration-frames-infinity';
import noFrom0 from './rules/no-from-0';
import noStringAssets from './rules/no-string-assets';
import nonPureAnimation from './rules/non-pure-animation';
import slowCssProperty from './rules/slow-css-property';
import staticFileNoRelative from './rules/staticfile-no-relative';
import staticFileNoRemote from './rules/staticfile-no-remote';
import useGifComponent from './rules/use-gif-component';
import v4Import from './rules/v4-import';
import volumeCallback from './rules/volume-callback';
import warnNativeMediaTag from './rules/warn-native-media-tag';

const rules = {
	'warn-native-media-tag': warnNativeMediaTag,
	'deterministic-randomness': deterministicRandomness,
	'no-string-assets': noStringAssets,
	'even-dimensions': evenDimensions,
	'duration-in-frames': durationInFrames,
	'from-0': noFrom0,
	'volume-callback': volumeCallback,
	'use-gif-component': useGifComponent,
	'staticfile-no-relative': staticFileNoRelative,
	'staticfile-no-remote': staticFileNoRemote,
	'no-background-image': noBackgroundImage,
	'non-pure-animation': nonPureAnimation,
	'slow-css-property': slowCssProperty,
	'v4-config-import': v4Import,
};

const recommendedRuleConfig = {
	'@arckhe-remotion/warn-native-media-tag': 'error',
	'@arckhe-remotion/deterministic-randomness': 'error',
	'@arckhe-remotion/no-string-assets': 'error',
	'@arckhe-remotion/even-dimensions': 'error',
	'@arckhe-remotion/duration-in-frames': 'error',
	'@arckhe-remotion/from-0': 'error',
	'@arckhe-remotion/volume-callback': 'error',
	'@arckhe-remotion/use-gif-component': 'error',
	'@arckhe-remotion/staticfile-no-relative': 'error',
	'@arckhe-remotion/staticfile-no-remote': 'error',
	'@arckhe-remotion/no-background-image': 'error',
	'@arckhe-remotion/non-pure-animation': 'warn',
	'@arckhe-remotion/v4-config-import': 'error',
} as const;

const configs = {
	recommended: {
		rules: recommendedRuleConfig,
		plugins: ['@remotion'],
	},
} as const;

const flatPlugin = {
	rules: recommendedRuleConfig,
	plugins: {
		'@remotion': {
			rules: rules,
		},
	},
};

export = {
	configs,
	rules,
	flatPlugin,
};
