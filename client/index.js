import { render } from 'react-dom';
import { Provider } from 'react-redux';
import App from './App';

import configureStore from './redux/configureStore';

const store = configureStore({
  mainReducer: {
    theme: 'dark'
  }
});

render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
);
