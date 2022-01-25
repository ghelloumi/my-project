import PropTypes from 'prop-types';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'styled-components';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { selectLocale, selectTheme, selectTranslation } from './redux/main/mainSelectors';
import { LOCALES } from './i18n/locales';
import theme from './config/theme/theme';
import GlobalStyle from './config/theme/GlobalStyle';
import { getTranslationServiceAction } from './redux/main/mainActions';

const ConfigComponent = ({ children }) => {
	const dispatch = useDispatch();

	// Theme
	const myTheme = selectTheme();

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
		<IntlProvider messages={messages} locale={locale} defaultLocale={LOCALES.EN_US}>
			<ThemeProvider theme={theme(myTheme)}>
				<GlobalStyle />
				{children}
			</ThemeProvider>
		</IntlProvider>
	);
};

ConfigComponent.propTypes = {
	children: PropTypes.node.isRequired
};

export default ConfigComponent;
