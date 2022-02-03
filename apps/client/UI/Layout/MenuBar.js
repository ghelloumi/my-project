import styled from 'styled-components';
import _get from 'lodash/get';
import ThemeSwitcher from '../molecules/ThemeSwitcher';

const MenuBarContainer = styled.div`
	height: 100%;
	width: 20px;
	background: ${({ theme }) => _get(theme, 'palette.background.type2')};
`;

const MenuBar = ({}) => {
	const a = '';
	return (
		<MenuBarContainer>
			<ThemeSwitcher />
		</MenuBarContainer>
	);
};

MenuBar.propTypes = {};

export default MenuBar;
