import styled from 'styled-components';
import Icon from '../../UI/atoms/Icon/Icon';
import Tooltip, { TOOLTIP_DIRECTIONS } from '../../UI/atoms/Tooltip';

const TooltipContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
`;

export default {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  args: {
    children: <Icon name="account" />,
    content: 'Account icon',
    direction: 'top',
    delay: 1
  },
  argTypes: {
    direction: {
      control: { type: 'select' },
      options: TOOLTIP_DIRECTIONS,
      description: 'The tooltip direction'
    },
    delay: {
      control: { type: 'number' },
      description: 'The tooltip showing delay'
    },
    content: {
      control: {
        type: 'text'
      },
      description: 'Tooltip message'
    }
  }
};

export const TooltipComponent = (args) => <Tooltip {...args} />;

export const TooltipDirections = (args) => (
  <div>
    <p>Click to copy icon name</p>
    {TOOLTIP_DIRECTIONS.map((tooltipDirection) => (
      <Tooltip
        key={tooltipDirection}
        direction={tooltipDirection}
        content={args.content}
        delay={args.delay}>
        <TooltipContent
          onClick={() =>
            navigator.clipboard.writeText(
              `<Tooltip direction={"${tooltipDirection}"} content={"${args.content}"} delay={${args.delay}}/>`
            )
          }>
          <Icon name="account" />
          {tooltipDirection}
        </TooltipContent>
      </Tooltip>
    ))}
  </div>
);
