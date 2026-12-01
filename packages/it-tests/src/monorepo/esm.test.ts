import {expect, test} from 'bun:test';
import {execSync} from 'child_process';

test('Should be able to "import" frontend in node', async () => {
	execSync(
		`node --input-type=module -e "import {TransitionSeries} from '@arckhe-remotion/transitions'; console.log(TransitionSeries)"`,
	);
	execSync(
		`node --input-type=module -e "import {Player} from '@arckhe-remotion/player'; console.log(Player)"`,
	);
	execSync(
		`node --input-type=module -e "import {preloadAudio} from '@arckhe-remotion/preload'; console.log(preloadAudio)"`,
	);
	execSync(
		`node --input-type=module -e "import {Rect} from '@arckhe-remotion/shapes'; console.log(Rect)"`,
	);
	execSync(
		`node --input-type=module -e "import {zColor} from '@arckhe-remotion/zod-types'; console.log(zColor)"`,
	);
	execSync(
		`node --input-type=module -e "import {noise2D} from '@arckhe-remotion/noise'; console.log(noise2D)"`,
	);
	execSync(
		`node --input-type=module -e "import {CameraMotionBlur} from '@arckhe-remotion/motion-blur'; console.log(CameraMotionBlur)"`,
	);
	execSync(
		`node --input-type=module -e "import {getVideoMetadata} from '@arckhe-remotion/media-utils'; console.log(getVideoMetadata)"`,
	);

	execSync(
		`node --input-type=module -e "import {measureText} from '@arckhe-remotion/layout-utils'; console.log(measureText)"`,
	);
	execSync(
		`node --input-type=module -e "import {getRenderProgress} from '@arckhe-remotion/lambda/client'; console.log(getRenderProgress)"`,
	);
	execSync(
		`node --input-type=module -e "import {getRenderProgress} from '@arckhe-remotion/lambda'; console.log(getRenderProgress)"`,
	);
	execSync(
		`node --input-type=module -e "import {loadFont} from '@arckhe-remotion/google-fonts/Montserrat'; console.log(loadFont)"`,
	);

	expect(() =>
		execSync(
			`node --input-type=module -e "import {Misspell} from '@arckhe-remotion/shapes'; console.log(Rect)"`,
			{
				stdio: 'ignore',
			},
		),
	).toThrow();
});
