import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { defaultColor } from '../../config/theme/theme';

const ColorComponentComponent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const Color = styled.div`
  height: ${({ theme }) => theme.sizes.xl + theme.sizes.l}px;
  width: ${({ theme }) => 3 * theme.sizes.xl + theme.sizes.l}px;
  background: ${({ theme, variant, type }) =>
    _get(theme, `palette.${variant}.${type}`, defaultColor)};
`;

const ColorName = styled.p``;

const ColorComponent = ({ name, variant, type }) => (
  <ColorComponentComponent>
    <Color variant={variant} type={type} />
    <ColorName>{name}</ColorName>
  </ColorComponentComponent>
);

ColorComponent.propTypes = {
  name: PropTypes.string,
  variant: PropTypes.string,
  type: PropTypes.string
};

ColorComponent.defaultProps = {
  name: 'color',
  variant: 'background',
  type: 'default'
};

export default ColorComponent;
