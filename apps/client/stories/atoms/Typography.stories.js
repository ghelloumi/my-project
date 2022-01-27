// Typography.stories.js
import styled from 'styled-components';
import Text from '../../UI/atoms/Text';
import { getColorsNames, typography } from '../../config/theme/theme';

const Weight = styled.span`
	color: grey;
`;

const typographyWeights = Object.keys(typography);

export default {
	title: 'Base/Text',
	component: Text,
	args: {
		children: 'Hello world',
		weight: 'regular',
		color: 'black.default',
		size: '1rem'
	},
	argTypes: {
		weight: {
			control: { type: 'select' },
			options: typographyWeights,
			description: 'The text Weight',
			default: 'regular'
		},
		color: {
			control: { type: 'select' },
			options: getColorsNames(),
			description: 'The text Color'
		},
		size: {
			control: { type: 'text' },
			description: 'The text Size'
		}
	}
};

export const TextComponent = (args) => <Text {...args}>Test</Text>;

export const TextWeights = (args) =>
	Object.keys(typography).map((typographyName) => (
		<div key={typographyName}>
			<Text weight={typographyName} color={args.color} size={args.size}>
				<span>(Weight: {typography[typographyName]})</span> {typographyName} text
			</Text>
		</div>
	));
