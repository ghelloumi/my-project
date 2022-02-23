import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { IntlProvider } from 'react-intl';
import PropTypes from 'prop-types';
import { selectLocale, selectTranslation } from '../../redux/main/mainSelectors';
import { getTranslationServiceAction } from '../../redux/main/mainActions';

const IntlConfig = ({ children }) => {
  const dispatch = useDispatch();

  // i18n
  const { i18n, i18nError, i18nLoading } = selectTranslation();
  const locale = selectLocale();

  useEffect(() => {
    if (!i18n) {
      dispatch(getTranslationServiceAction());
    }
  }, [i18n]);

  const messages =
    i18n &&
    Object.assign(
      {},
      ...i18n.map((section) => {
        const newObj = {};
        section.translationKeys.forEach((l) => {
          newObj[`${section.sectionName}.${l.key}`] = l.value;
        });

        return newObj;
      })
    );

  return (
    <IntlProvider
      messages={messages}
      locale={locale}
      defaultLocale={process.env.APP_DEFAULT_LOCALE}>
      {children}
    </IntlProvider>
  );
};

IntlConfig.propTypes = {
  children: PropTypes.node.isRequired
};

export default IntlConfig;
