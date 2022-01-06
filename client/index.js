import { render } from 'react-dom';
import { ThemeProvider } from 'styled-components';
import { Provider } from 'react-redux';
import App from './App';

import configureStore from './redux/configureStore';
import { palette } from './config/palette/palette';

const store = configureStore();

render(
  <Provider store={store}>
    <ThemeProvider theme={palette[store.getState()?.mainReducer?.theme]}>
      <App />
    </ThemeProvider>
  </Provider>,
  document.getElementById('root')
);
