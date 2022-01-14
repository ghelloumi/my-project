import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import theme from './config/theme/theme';
import GlobalStyle from './config/theme/GlobalStyle';
import ColorComponent from './UI/atoms/ColorComponent';
import { setThemeAction } from './redux/main/mainActions';
import { getThemeSelector } from './redux/main/mainSelectors';
import Text from './UI/atoms/Text';
import useTranslate from './hooks/useTranslate';

const App = () => {
  const dispatch = useDispatch();
  const myTheme = getThemeSelector();
  const { t } = useTranslate();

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
    <ThemeProvider theme={theme(myTheme)}>
      <GlobalStyle />
      <div>
        <button onClick={handleChangeTheme}>Change Theme</button>
        <h1>Hello world, my theme is {myTheme}</h1>
        <h1>my translation example is {t('Common.goodMorning', 'default')}</h1>
        <ColorComponent name="ll" variant="primary" type="default" />
        <Text weight="thin" color="primary.default">
          Hello world
        </Text>
      </div>
    </ThemeProvider>
  );
};

export default hot(App);
