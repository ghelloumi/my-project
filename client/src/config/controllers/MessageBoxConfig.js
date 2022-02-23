import PropTypes from 'prop-types';
import { Fragment } from 'react';
import { selectMessages } from '../../redux/main/mainSelectors';
import MessageBox, { MESSAGE_POSITIONS } from '../../UI/molecules/MessageBox';

const MessageBoxConfig = ({ children }) => {
  const messages = selectMessages();

  return (
    <Fragment>
      {MESSAGE_POSITIONS.map(
        (messagePosition) =>
          !!messages[messagePosition].length &&
          messages[messagePosition].map(
            (
              {
                id,
                type,
                message = messagePosition,
                position = 'top',
                delay = 400,
                withProgress = false
              },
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
