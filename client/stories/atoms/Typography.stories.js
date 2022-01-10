// Typography.stories.js
import styled from 'styled-components';
import Text from '../../UI/atoms/Text';
import { typographyModel } from '../../config/theme/theme';

const TypographyName = styled.p``;

export default {
	title: 'Text',
	component: Text,
	args: {
		text: 'Hello world',
		weight: 'regular',
		color: 'default'
	},
	argTypes: {
		text: { control: 'text' },
		weight: {
			control: { type: 'select' },
			options: typographyModel
		},
		type: {
			color: { type: 'text' }
		},
		color: {
			control: 'color'
		}
	}
};

export const TextComponent = (args) => <Text {...args} />;

export const TextComponents = () =>
	typographyModel.map((typography) => (
		<div>
			<TypographyName>{typography}</TypographyName>
			<Text weight={typography} />
		</div>
	));
