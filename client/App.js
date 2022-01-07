import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import styled, { ThemeProvider } from 'styled-components';
import { setThemeAction } from './redux/actions';
import { getThemeSelector } from './redux/mainSelectors';
import theme, { getColor } from './config/theme/theme';
import ColorComponent from './config/theme/Palette/ColorComponent';

import './App.scss';

const H1 = styled.h1`
  // eslint-disable-next-line no-shadow
  background: ${({ theme }) => theme.palette.primary.default};
`;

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
        <H1>Hello world, my theme is {myTheme}</H1>
        <ColorComponent name="ll" variant="primary" type="default" />
      </div>
    </ThemeProvider>
  );
};

export default hot(App);
