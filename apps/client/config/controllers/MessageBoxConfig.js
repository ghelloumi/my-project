import PropTypes from 'prop-types';

const MessageBoxConfig = ({ children }) => {
	const j = '';
	return <div>{children}</div>;
};

MessageBoxConfig.propTypes = {
	children: PropTypes.node.isRequired
};

export default MessageBoxConfig;
