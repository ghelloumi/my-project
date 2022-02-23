import { useIntl } from 'react-intl';
import { useCallback } from 'react';

/**
 * Provide a friendly method for translating text using react-intl
 *
 * ## Example
 *
 *   const {t} = useTranslate()
 *   <div>{t('Example.example')}</div>
 *
 */
export default function useTranslate() {
  const { formatMessage } = useIntl();

  const t = useCallback(
    (id, defaultMessage, params) =>
      formatMessage(
        { id, defaultMessage: defaultMessage || `[[i18n not found: ${id}]]` },
        defaultMessage === undefined ? params : defaultMessage
      ),
    [formatMessage]
  );

  return { t };
}
