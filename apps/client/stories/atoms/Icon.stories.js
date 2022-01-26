// Icon.stories.js
import styled from 'styled-components';
import Icon, { ICONS_NAMES, ICONS_SIZES } from '../../UI/atoms/Icon/Icon';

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
		tooltip: 'tooltip example',
		size: 'medium',
		disabled: false
	},
	argTypes: {
		name: {
			control: { type: 'select' },
			options: ICONS_NAMES,
			description: 'The icon name'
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
		tooltip: {
			control: {
				type: 'text'
			},
			description: 'Icon tooltip'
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
						navigator.clipboard.writeText(`<Icon name={${iconName}} size={${args.size}} />`)
					}>
					<Icon name={iconName} tooltip={args.tooltip} size={args.size} disabled={args.disabled} />
					{iconName}
				</IconContainer>
			))}
		</IconsContainer>
	</div>
);
