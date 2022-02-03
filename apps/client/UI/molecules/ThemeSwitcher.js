import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { selectTheme } from '../../redux/main/mainSelectors';
import { setThemeAction } from '../../redux/main/mainActions';

const Container = styled.div``;

const ThemeSwitcher = () => {
	const dispatch = useDispatch();

	const myTheme = selectTheme();

	const handleChangeTheme = () => {
		dispatch(
			setThemeAction(
				myTheme === process.env.APP_THEME_LIGHT
					? process.env.APP_THEME_DARK
					: process.env.APP_THEME_LIGHT
			)
		);
	};

	return (
		<Container>
			{' '}
			<button style={{ position: 'absolute' }} onClick={handleChangeTheme}>
				Change Theme
			</button>
		</Container>
	);
};

ThemeSwitcher.propTypes = {};

export default ThemeSwitcher;
