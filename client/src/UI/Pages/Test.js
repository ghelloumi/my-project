import { hot } from 'react-hot-loader/root';
import { useDispatch } from 'react-redux';
import ColorComponent from '../atoms/ColorComponent';
import { setThemeAction, showMessageBoxAction } from '../../redux/main/mainActions';
import { selectTheme } from '../../redux/main/mainSelectors';
import Text from '../atoms/Text';
import Icon from '../atoms/Icon/Icon';
import Tooltip from '../atoms/Tooltip';
import useTranslate from '../../hooks/useTranslate';

const Test = () => {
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

  const handleShowMessage = (position) => {
    dispatch(
      showMessageBoxAction({
        delay: 6000,
        type: 'error',
        message: 'message3',
        position,
        withProgress: true
      })
    );
  };

  return (
    <div>
      <br />
      <button onClick={() => handleShowMessage('top')}> Add Message Top</button>
      <button onClick={() => handleShowMessage('bottom')}> Add Message Bottom</button>
      {/* <button onClick={handleGetTranslations}>Get Translations</button> */}
      <Tooltip content="Helloo" direction="left">
        <Icon name="close" size="huge" onClick={() => console.log('ok')} />
      </Tooltip>
      <button onClick={handleChangeTheme}>Change Theme</button>
      <h1>Hello world, my theme is {myTheme}</h1>
      <p>my translation example is {t('Common.acommon1', 'default')}</p>
      <ColorComponent name="ll" variant="primary" type="default" />

      <Text weight="thin" color="primary.default">
        Hello world
      </Text>
    </div>
  );
};

export default hot(Test);
