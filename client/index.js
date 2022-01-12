import { render } from 'react-dom';
import { Provider } from 'react-redux';
import { IntlProvider } from 'react-intl';
import App from './App';
import configureStore from './redux/configureStore';
import { LOCALES } from './i18n/locales';
import { messages } from './i18n/messages';

const store = configureStore();
const locale = LOCALES.ENGLISH_US;

render(
  <Provider store={store}>
    <IntlProvider messages={messages[locale]} locale={locale} defaultLocale={LOCALES.ENGLISH_US}>
      <App />
    </IntlProvider>
  </Provider>,
  document.getElementById('root')
);
