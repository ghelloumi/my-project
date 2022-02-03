import styled from 'styled-components';
import PropTypes from 'prop-types';

const Container = styled.div``;

const RoutesContainer = ({ children }) => <Container>{children}</Container>;

RoutesContainer.propTypes = {
	children: PropTypes.node.isRequired
};

export default RoutesContainer;
