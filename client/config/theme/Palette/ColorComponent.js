import styled from 'styled-components';
import PropTypes from 'prop-types';

const ColorComponentComponent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const Color = styled.div`
  height: 100px;
  width: 100px;
  background: ${({ color }) => color};
  border: 1px solid ${({ theme }) => theme.palette.primary.default};
`;

const ColorName = styled.p``;

const ColorComponent = ({ color, name }) => (
  <ColorComponentComponent>
    <Color color={color} />
    <ColorName>{name}</ColorName>
  </ColorComponentComponent>
);

ColorComponent.propTypes = {
  color: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired
};

export default ColorComponent;
