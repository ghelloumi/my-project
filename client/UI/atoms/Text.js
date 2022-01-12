import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { defaultColor, getColorsNames, typography } from '../../config/theme/theme';

const Paragraph = styled.p`
	font-weight: ${({ theme, weight }) => theme.typography[weight]};
	color: ${({ theme, color }) => _get(theme, `palette.${color}`, 'background.default')};
`;

const Text = ({ weight, color, children }) => (
	<Paragraph weight={weight} color={color}>
		{children}
	</Paragraph>
);

Text.propTypes = {
	weight: PropTypes.oneOf(Object.keys(typography)),
	color: PropTypes.oneOf(getColorsNames()),
	children: PropTypes.string.isRequired
};

Text.defaultProps = {
	weight: 'regular',
	color: defaultColor
};

export default Text;
