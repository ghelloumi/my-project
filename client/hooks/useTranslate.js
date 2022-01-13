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
		(id, params) => formatMessage({ id, defaultMessage: `[[i18n not found: ${id}]]` }, params),
		[formatMessage]
	);

	return { t };
}
