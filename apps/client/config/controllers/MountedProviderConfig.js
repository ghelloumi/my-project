import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const MountedProviderConfig = ({ children }) => {
	const [hasMounted, setHasMounted] = useState(false);

	useEffect(() => {
		setHasMounted(true);
	}, []);

	if (!hasMounted) {
		return null;
	}

	return <div>{children}</div>;
};

MountedProviderConfig.propTypes = {
	children: PropTypes.node.isRequired
};

export default MountedProviderConfig;
