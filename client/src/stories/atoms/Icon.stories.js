// Icon.stories.js
import styled from 'styled-components';
import Icon, { ICONS_NAMES, ICONS_SIZES } from '../../UI/atoms/Icon/Icon';
import { getColorsNames } from '../../config/theme/theme';

const IconsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 20px;
  cursor: pointer;

  &:hover {
    background: rgba(56, 190, 213, 0.2);
  }
`;

export default {
  title: 'Atoms/Icon',
  component: Icon,
  args: {
    name: 'account',
    disabled: false
  },
  argTypes: {
    name: {
      control: { type: 'select' },
      options: ICONS_NAMES,
      description: 'The icon name',
      color: 'default'
    },
    size: {
      control: { type: 'select' },
      options: ICONS_SIZES,
      description: 'The text Color',
      default: 'medium'
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable/Enable icon'
    },
    color: {
      control: { type: 'select' },
      options: getColorsNames(),
      description: 'The text Color'
    }
  }
};

export const IconComponent = (args) => <Icon {...args} />;

export const IconNames = (args) => (
  <div>
    <p>Click to copy icon name</p>
    <IconsContainer>
      {ICONS_NAMES.map((iconName) => (
        <IconContainer
          key={iconName}
          onClick={() =>
            navigator.clipboard.writeText(
              `<Icon name={${iconName}} size={${args.size}} color={'${args.color}'} disabled={${args.disabled}}/>`
            )
          }>
          <Icon name={iconName} size={args.size} disabled={args.disabled} color={args.color} />
          {iconName}
        </IconContainer>
      ))}
    </IconsContainer>
  </div>
);
