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
		color: 'default'
	},
	argTypes: {
		weight: {
			control: { type: 'select' },
			options: typographyWeights,
			description: 'The text Weight'
		},
		color: {
			control: { type: 'select' },
			options: getColorsNames(),
			description: 'The text Color'
		}
	}
};

export const TextComponent = (args) => <Text {...args}>Test</Text>;

export const TextWeights = (args) =>
	Object.keys(typography).map((typographyName) => (
		<div key={typographyName}>
			<Text weight={typographyName} color={args.color}>
				<Weight>(Weight: {typography[typographyName]})</Weight> {typographyName} text
			</Text>
		</div>
	));
