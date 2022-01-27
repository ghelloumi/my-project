import PropTypes from 'prop-types';
import { Fragment } from 'react';
import { selectMessages } from '../../redux/main/mainSelectors';
import MessageBox from '../../UI/molecules/MessageBox';

const MessageBoxConfig = ({ children }) => {
	const messages = selectMessages();

	return (
		<Fragment>
			{!!messages.length &&
				messages.map(
					(
						{ id, type, message = 'bottom', position = 'top', delay = 400, withProgress = false },
						index
					) => (
						<MessageBox
							key={id}
							id={id}
							type={type}
							message={message}
							position={position}
							delay={delay}
							index={index}
							withProgress={withProgress}
						/>
					)
				)}
			{children}
		</Fragment>
	);
};

MessageBoxConfig.propTypes = {
	children: PropTypes.node.isRequired
};

export default MessageBoxConfig;
