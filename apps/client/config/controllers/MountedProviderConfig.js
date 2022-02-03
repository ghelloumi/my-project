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

	return children;
};

MountedProviderConfig.propTypes = {
	children: PropTypes.node.isRequired
};

export default MountedProviderConfig;
