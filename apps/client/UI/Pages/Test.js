import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import ColorComponent from '../atoms/ColorComponent';
import { setThemeAction, showMessageBoxAction } from '../../redux/main/mainActions';
import Text from '../atoms/Text';
import Icon from '../atoms/Icon/Icon';
import Tooltip from '../atoms/Tooltip';
import useTranslate from '../../hooks/useTranslate';
import ToggleSwitch from '../atoms/ToggleSwitch';
import ThemeSwitcher from '../molecules/ThemeSwitcher';
import { selectLocale, selectTheme } from '../../redux/main/mainSelectors';

const Test = () => {
	const { t } = useTranslate();
	const dispatch = useDispatch();

	const handleShowMessage = (position) => {
		dispatch(
			showMessageBoxAction({
				delay: 6000000,
				type: 'error',
				message: 'message3',
				position,
				withProgress: true
			})
		);
	};

	const myTheme = selectTheme();
	const locale = selectLocale();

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
		<div>
			<button onClick={handleChangeTheme}>Change Theme</button>
			Selected Locale : {locale}
			<ToggleSwitch
				label1="btn1 "
				label2="btn2"
				icon1="account"
				icon2="add"
				size="large"
				onChange={(value) => console.log(value)}
				isSwitched
			/>
			<br />
			<Tooltip content="Helloo" direction="left">
				<Icon name="close" size="huge" onClick={() => console.log('ok')} />
			</Tooltip>
			<ThemeSwitcher />
			<br />
			<button onClick={() => handleShowMessage('top')}> Add Message Top</button>
			<button onClick={() => handleShowMessage('bottom')}> Add Message Bottom</button>
			{/* <button onClick={handleGetTranslations}>Get Translations</button> */}
			<p>my translation example is {t('Common.acommon1', 'default')}</p>
			<ColorComponent name="ll" variant="primary" type="default" />
			<Text weight="thin" color="primary.default">
				Hello world
			</Text>
		</div>
	);
};

export default hot(Test);
