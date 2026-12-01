import {VERSION} from 'arckhe-remotion/version';

export const serviceVersionString = () => {
	return VERSION.replace(/\./g, '-').replace(/\+/g, '-');
};
