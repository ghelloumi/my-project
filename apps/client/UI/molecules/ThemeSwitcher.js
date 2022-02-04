import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { setThemeAction } from '../../redux/main/mainActions';
import { selectTheme } from '../../redux/main/mainSelectors';
import ToggleSwitch from '../atoms/ToggleSwitch';
import useTranslate from '../../hooks/useTranslate';

const Container = styled.div``;

const ThemeSwitcher = () => {
	const dispatch = useDispatch();
	const myTheme = selectTheme();
	const { t } = useTranslate();

	const handleThemeChange = (value) => {
		dispatch(
			setThemeAction(
				value.label.toLowerCase() === t('Common.dark')
					? process.env.APP_THEME_DARK
					: process.env.APP_THEME_Light
			)
		);
	};

	return (
		<Container>
			<p>Change Theme</p>
			<ToggleSwitch
				label1={t('Common.dark')}
				label2={t('Common.light')}
				onChange={handleThemeChange}
				isSwitched={myTheme === process.env.APP_THEME_LIGHT}
			/>
		</Container>
	);
};

ThemeSwitcher.propTypes = {};

export default ThemeSwitcher;
