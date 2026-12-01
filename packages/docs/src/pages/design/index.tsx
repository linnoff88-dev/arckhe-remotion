import Head from '@docusaurus/Head';
import {DesignPage} from '@arckhe-remotion/promo-pages/dist/design.js';
import Layout from '@theme/Layout';
import React from 'react';

export default () => {
	return (
		<Layout>
			<Head>
				<title>Remotion | Design</title>
				<meta
					name="description"
					content="Example usage for @arckhe-remotion/design components."
				/>
			</Head>
			<DesignPage />
		</Layout>
	);
};
