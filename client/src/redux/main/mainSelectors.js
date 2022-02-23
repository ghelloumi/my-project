import { useSelector } from 'react-redux';

export const selectTheme = () => {
  const { theme } = useSelector((data) => data && data.mainReducer);
  return theme;
};

export const selectTranslation = () => {
  const {
    data: i18n,
    error: i18nError,
    loading: i18nLoading
  } = useSelector((data) => data && data.mainReducer.i18n);

  return { i18n: i18n?.translations, i18nError, i18nLoading };
};

export const selectLocale = () => {
  const { locale } = useSelector((data) => data && data.mainReducer);

  return locale;
};

export const selectMessages = () => {
  const { messages } = useSelector((data) => data && data.mainReducer);

  return messages;
};
