import { useEffect, useState } from 'react';
import styled from 'styled-components';
import _isEmpty from 'lodash/isEmpty';
import TableBody from './Components/TableBody';
import newLocaleFixture from './newLocaleFixture.json';
import {
	addNewLocaleService,
	addNewTranslationKeyService,
	getTranslationsService,
	removeTranslationKeyService,
	updateFieldService
} from './translations.service';
import AddNewLocale from './Components/AddNewLocale';

const TranslationsTable = styled.table`
	border: 1px solid black;
	text-align: center;
	table-layout: fixed;
	width: 100%;

	& th,
	& td {
		border: 1px solid black;
		text-align: center;
	}
`;

const TableHead = styled.th`
	background: #efefef;
`;

const TRANSLATIONS_SECTIONS = ['Common', 'Atoms', 'Molecules', 'Organisms', 'Pages'];
const TRANSLATIONS_TABLE_TITLES = ['Key', 'Value', 'Description'];

const App = () => {
	// Hooks
	const [translations, setTranslations] = useState([]);
	const [selectedTranslations, setSelectedTranslations] = useState(null);

	// Functions
	const getTranslations = () => {
		getTranslationsService().then((res) => {
			if (res.length) {
				setTranslations(res);
				setSelectedTranslations(res[0]);
			}
		});
	};

	const onLocaleSelect = (event) => {
		setSelectedTranslations(
			translations.find((translation) => translation.locale === event.target.value)
		);
	};

	const addNewLocale = (newLocale) => {
		if (newLocale) {
			addNewLocaleService(newLocaleFixture, newLocale).then(async (response) => {
				const newTranslation = await response;
				setTranslations((prevState) => [...prevState, newTranslation]);
				setSelectedTranslations(newTranslation);
			});
		}
	};

	const addNewTranslationKey = (locale, section, values) => {
		addNewTranslationKeyService(locale, section, values).then(() => {
			setSelectedTranslations((prevState) => ({
				...prevState,
				translations: prevState.translations.map((e) => {
					if (e.sectionName === section) {
						return {
							...e,
							translationKeys: [...e.translationKeys, values]
						};
					}
					return e;
				})
			}));
		});
	};

	const removeTranslationKey = (locale, section, key) => {
		removeTranslationKeyService(locale, section, key).then(() => {
			setSelectedTranslations((prevState) => ({
				...prevState,
				translations: prevState.translations.map((e) => {
					if (e.sectionName === section) {
						return {
							...e,
							translationKeys: e.translationKeys.filter(
								(translationKey) => translationKey.key !== key
							)
						};
					}
					return e;
				})
			}));
		});
	};

	const updateTranslationKeyField = (locale, section, key, value, fieldToUpdate) => {
		updateFieldService(locale, section, key, value, fieldToUpdate).then(() => {
			setSelectedTranslations((prevState) => ({
				...prevState,
				translations: prevState.translations.map((e) => {
					if (e.sectionName === section) {
						return {
							...e,
							translationKeys: e.translationKeys.map((translationKey) =>
								translationKey.key === key
									? {
											...translationKey,
											[fieldToUpdate === 'value' ? 'value' : 'description']: value
									  }
									: translationKey
							)
						};
					}
					return e;
				})
			}));
		});
	};

	useEffect(() => {
		if (!translations.length) {
			getTranslations();
		}
	}, [translations]);

	const { locale: translationLocale } = selectedTranslations || {};

	return (
		<div>
			<select onChange={onLocaleSelect} value={translationLocale}>
				{translations &&
					translations.map((translation) => (
						<option key={translation.locale} value={translation.locale}>
							{translation.locale}
						</option>
					))}
			</select>
			<AddNewLocale addNewLocale={addNewLocale} />
			<div>
				<p>
					Selected Locale: <span>{translationLocale}</span>
				</p>
				<p>Translations:</p>
				{!_isEmpty(selectedTranslations) &&
					TRANSLATIONS_SECTIONS.map((section) => (
						<div key={section} className="Translations__container">
							<p>{section}</p>
							<TranslationsTable
								className="Translations__Table"
								width="100%"
								cellPadding="0"
								cellSpacing="0">
								<thead>
									<tr>
										{TRANSLATIONS_TABLE_TITLES.map((translationsTableTitle) => (
											<TableHead key={translationsTableTitle}>{translationsTableTitle}</TableHead>
										))}
									</tr>
								</thead>
								<TableBody
									locale={translationLocale}
									section={section}
									selectedTranslationsSection={selectedTranslations.translations.find(
										(e) => e.sectionName === section
									)}
									addNewTranslationKey={addNewTranslationKey}
									removeTranslationKey={removeTranslationKey}
									updateTranslationKeyField={updateTranslationKeyField}
								/>
							</TranslationsTable>
						</div>
					))}
			</div>
		</div>
	);
};

export default App;
