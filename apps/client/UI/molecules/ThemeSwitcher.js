import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { setThemeAction } from '../../redux/main/mainActions';
import { selectTheme } from '../../redux/main/mainSelectors';
import ToggleSwitch from '../atoms/ToggleSwitch';

const Container = styled.div``;

const ThemeSwitcher = () => {
	const dispatch = useDispatch();
	const myTheme = selectTheme();

	console.log(myTheme);

	const handleThemeChange = (value) => {
		dispatch(setThemeAction(value.label));
	};

	return (
		<Container>
			<p>Change Theme</p>
			<ToggleSwitch
				label1={process.env.APP_THEME_DARK}
				label2={process.env.APP_THEME_LIGHT}
				onChange={handleThemeChange}
				isSwitched={myTheme === process.env.APP_THEME_LIGHT}
			/>
		</Container>
	);
};

ThemeSwitcher.propTypes = {};

export default ThemeSwitcher;
