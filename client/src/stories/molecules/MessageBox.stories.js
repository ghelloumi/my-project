import { Provider, useDispatch } from 'react-redux';
import styled from 'styled-components';
import MessageBox, { MESSAGE_BOX_TYPES, MESSAGE_POSITIONS } from '../../UI/molecules/MessageBox';
import { showMessageBoxAction } from '../../redux/main/mainActions';
import configureStore from '../../redux/configureStore';
import MessageBoxConfig from '../../config/controllers/MessageBoxConfig';

const BtnContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 150px;
`;

const Btn = styled.button`
  margin: 10px 0;
  height: 50px;
  cursor: pointer;
`;

const store = configureStore();

export default {
  title: 'Molecules/MessageBox',
  component: MessageBox,
  args: {
    id: '0',
    type: 'success',
    message: 'Message box example',
    delay: 0,
    position: 'top',
    index: 0,
    withProgress: false
  },
  argTypes: {
    index: { control: false },
    id: { control: false },
    position: {
      control: { type: 'select' },
      options: MESSAGE_POSITIONS,
      description: 'The message box position'
    },
    delay: {
      control: { type: 'number' },
      description: 'The message box showing delay'
    },
    type: {
      control: {
        type: 'select'
      },
      options: MESSAGE_BOX_TYPES,
      description: 'Message box type'
    },
    message: {
      control: {
        type: 'text'
      },
      description: 'Message box message'
    }
  },
  decorators: [
    (Story) => (
      <Provider store={store}>
        <MessageBoxConfig>
          <Story />
        </MessageBoxConfig>
      </Provider>
    )
  ]
};

export const MessageBoxComponent = (args) => <MessageBox {...args} />;

export const MessageBoxPositions = (args) => {
  const dispatch = useDispatch();

  const handleShowMessage = (position) => {
    dispatch(
      showMessageBoxAction({
        delay: args.delay,
        type: args.type,
        message: args.message,
        position,
        withProgress: args.withProgress
      })
    );

    navigator.clipboard.writeText(`dispatch(
\t\t\tshowMessageBoxAction({
\t\t\t\tdelay: ${args.delay},
\t\t\t\ttype:${args.type},
\t\t\t\tmessage: ${args.message},
\t\t\t\tposition: ${position},
\t\t\t\twithProgress: ${args.withProgress}
\t\t\t})
\t\t);`);
  };

  return (
    <div>
      <p>Click to copy icon name</p>
      <BtnContainer>
        <Btn onClick={() => handleShowMessage('top')}> Add Message Top</Btn>
        <Btn onClick={() => handleShowMessage('bottom')}> Add Message Bottom</Btn>
      </BtnContainer>
    </div>
  );
};
