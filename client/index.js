import { render } from 'react-dom';
import { Provider } from 'react-redux';
import { IntlProvider } from 'react-intl';

import configureStore from './redux/configureStore';
import { LOCALES } from './i18n/locales';
import { messages } from './i18n/messages';

import App from './App';

const store = configureStore();
const locale = LOCALES.EN_US;

render(
  <Provider store={store}>
    <IntlProvider messages={messages[locale]} locale={locale} defaultLocale={LOCALES.EN_US}>
      <App />
    </IntlProvider>
  </Provider>,
  document.getElementById('root')
);
