import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { defaultColor, getColorsNames, typography } from '../../config/theme/theme';

const Paragraph = styled.p`
  font-weight: ${({ theme, weight }) => theme.typography[weight]};
  color: ${({ theme, color }) => _get(theme, `palette.${color}`, defaultColor)};
  ${({ size }) => size && `font-size:${size}`};
`;

const Text = ({ weight, color, children, size }) => (
  <Paragraph weight={weight} color={color} size={size}>
    {children}
  </Paragraph>
);

Text.propTypes = {
  size: PropTypes.string,
  weight: PropTypes.oneOf(Object.keys(typography)),
  color: PropTypes.oneOf(getColorsNames()),
  children: PropTypes.oneOfType([PropTypes.string.isRequired, PropTypes.array])
};

Text.defaultProps = {
  size: '1rem',
  weight: 'regular',
  color: defaultColor
};

export default Text;
