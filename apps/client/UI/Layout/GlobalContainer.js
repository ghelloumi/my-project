import styled from 'styled-components';
import PropTypes from 'prop-types';

const ContainerDiv = styled.div`
	display: flex;
	height: 100%;
	width: 100%;
`;

const GlobalContainer = ({ children }) => <ContainerDiv>{children}</ContainerDiv>;

GlobalContainer.propTypes = {
	children: PropTypes.node.isRequired
};

export default GlobalContainer;
