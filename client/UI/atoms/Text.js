import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { defaultColor, typographyModel } from '../../config/theme/theme';

const Paragraph = styled.p`
	font-weight: ${({ theme, weight }) => theme.typography[weight]};
	color: ${({ theme, color }) => _get(theme, `palette.${color}`, defaultColor)};
`;

const Text = ({ text, weight, color }) => (
	<Paragraph weight={weight} color={color}>
		{text}
	</Paragraph>
);

Text.propTypes = {
	text: PropTypes.string,
	weight: PropTypes.oneOf(typographyModel),
	color: PropTypes.string
};

Text.defaultProps = {
	text: 'Default Text',
	weight: 'regular',
	color: defaultColor
};

export default Text;
