import { hot } from 'react-hot-loader/root';
import './App.scss';
import { useDispatch, useSelector } from 'react-redux';
import { setThemeAction } from './redux/actions';
import { getThemeSelector } from './redux/mainSelectors';
import { getColor } from './config/palette/colors';

const App = () => {
  const dispatch = useDispatch();
  const theme = getThemeSelector();

  const handleChangeTheme = () => {
    dispatch(
      setThemeAction(
        theme === process.env.APP_THEME_LIGHT
          ? process.env.APP_THEME_DARK
          : process.env.APP_THEME_LIGHT
      )
    );
  };

  return (
    <div>
      <button onClick={handleChangeTheme}>Change Theme</button>
      <h1 style={{ background: getColor('primary') }}>Hello world, my theme is {theme}</h1>
    </div>
  );
};

export default hot(App);
