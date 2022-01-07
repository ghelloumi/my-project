import styled from 'styled-components';
import PropTypes from 'prop-types';

const ColorComponentComponent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const Color = styled.div`
  height: ${({ theme }) => 2 * theme.sizes.xl}px;
  width: ${({ theme }) => 2 * theme.sizes.xl}px;
  background: ${({ theme, variant, type }) => theme.palette[variant][type]};
  border: 1px solid ${({ theme, borderColor }) => borderColor || theme.palette.background.type4};
`;

const ColorName = styled.p``;

const ColorComponent = ({ name, variant, type, borderColor }) => (
  <ColorComponentComponent>
    <Color variant={variant} type={type} borderColor={borderColor} />
    <ColorName>{name}</ColorName>
  </ColorComponentComponent>
);

ColorComponent.propTypes = {
  name: PropTypes.string,
  variant: PropTypes.string,
  type: PropTypes.string,
  borderColor: PropTypes.string
};

ColorComponent.defaultProps = {
  name: 'color',
  variant: 'background',
  type: 'default',
  borderColor: ''
};

export default ColorComponent;
