import type {AnyRemotionOption} from '@arckhe-remotion/renderer';
import type {AvailableOptions} from '@arckhe-remotion/renderer/client';
import {BrowserSafeApis} from '@arckhe-remotion/renderer/client';
import {InfoBubble} from './InfoBubble';
import {OptionExplainer} from './OptionExplainer';

export const OptionExplainerBubble: React.FC<{
	id: AvailableOptions;
}> = ({id}) => {
	const option = BrowserSafeApis.options[id] as AnyRemotionOption<unknown>;

	return (
		<InfoBubble title="Learn more about this option">
			<OptionExplainer option={option} />
		</InfoBubble>
	);
};
