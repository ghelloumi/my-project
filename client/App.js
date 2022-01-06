import { hot } from 'react-hot-loader/root';
import './App.scss';
import { useDispatch, useSelector } from 'react-redux';
import { setThemeAction } from './redux/actions';

const App = () => {
  const dispatch = useDispatch();
  const { theme } = useSelector((data) => data && data.mainReducer);

  const handleChangeTheme = () => {
    dispatch(setThemeAction(theme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div>
      <button onClick={handleChangeTheme}>Change Theme</button>
      <h1>Hello world, my theme is {theme}</h1>
    </div>
  );
};

export default hot(App);
