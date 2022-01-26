import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import ColorComponent from './UI/atoms/ColorComponent';
import { setThemeAction } from './redux/main/mainActions';
import { selectTheme } from './redux/main/mainSelectors';
import Text from './UI/atoms/Text';
import useTranslate from './hooks/useTranslate';
import Icon from './UI/atoms/Icon/Icon';

const App = () => {
	const { t } = useTranslate();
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
		<div>
			{/* <button onClick={handleGetTranslations}>Get Translations</button> */}
			<Icon name="close" size="huge" disabled onClick={() => console.log('ok')} tooltip="hello" />
			<Icon name="close" size="huge" onClick={() => console.log('ok')} tooltip="hello" />
			<button onClick={handleChangeTheme}>Change Theme</button>
			<h1>Hello world, my theme is {myTheme}</h1>
			<h1>my translation example is {t('Common.acommon1', 'default')}</h1>
			<ColorComponent name="ll" variant="primary" type="default" />
			<Text weight="thin" color="primary.default">
				Hello world
			</Text>
		</div>
	);
};

export default hot(App);
