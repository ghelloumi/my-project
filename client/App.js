import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import styled, { ThemeProvider } from 'styled-components';
import { setThemeAction } from './redux/actions';
import { getThemeSelector } from './redux/mainSelectors';
import theme from './config/theme/theme';

import './App.scss';
import ColorComponent from './UI/atoms/ColorComponent';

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
      <div>
        <button onClick={handleChangeTheme}>Change Theme</button>
        <h1>Hello world, my theme is {myTheme}</h1>
        <ColorComponent name="ll" variant="primary" type="default" />
      </div>
    </ThemeProvider>
  );
};

export default hot(App);
