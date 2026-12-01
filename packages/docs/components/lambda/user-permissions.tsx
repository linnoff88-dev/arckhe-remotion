import {getUserPolicy} from '@arckhe-remotion/lambda/policies';
import React from 'react';

export const UserPolicy: React.FC = () => {
	return (
		<div>
			<pre>{getUserPolicy()}</pre>
		</div>
	);
};
