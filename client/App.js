import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import theme from './config/theme/theme';
import GlobalStyle from './config/theme/GlobalStyle';
import ColorComponent from './UI/atoms/ColorComponent';
import { setThemeAction } from './redux/main/mainActions';
import { getThemeSelector } from './redux/main/mainSelectors';
import Text from './UI/atoms/Text';

const App = () => {
  const dispatch = useDispatch();
  const myTheme = getThemeSelector();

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
        <ColorComponent name="ll" variant="primary" type="default" />
        <Text text="Hello world" weight="regular" color="primary.default" />
      </div>
    </ThemeProvider>
  );
};

export default hot(App);
