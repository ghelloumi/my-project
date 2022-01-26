import { useEffect, useState } from 'react';
import styled from 'styled-components';
import _isEmpty from 'lodash/isEmpty';
import TableBody from './Components/TableBody';
import newLocaleFixture from './newLocaleFixture.json';
import {
	addNewTranslationService,
	addNewTranslationKeyService,
	getTranslationsService,
	removeTranslationKeyService,
	updateFieldService
} from './translations.service';
import AddNewTranslation from './Components/AddNewTranslation';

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
	const getTranslations = (rank) => {
		getTranslationsService().then((res) => {
			if (res.length) {
				setTranslations(res);
				setSelectedTranslations(res[rank || 0]);
			}
		});
	};

	const addNewTranslation = (newLocaleName, newTranslationName) => {
		if (newLocaleName && newTranslationName) {
			addNewTranslationService(newLocaleFixture, newTranslationName, newLocaleName).then(
				async (response) => {
					const newTranslation = await response;
					setTranslations((prevState) => [...prevState, newTranslation]);
					setSelectedTranslations(newTranslation);
				}
			);
		}
	};

	const addNewTranslationKey = (translationName, section, values) => {
		addNewTranslationKeyService(translationName, section, values).then((res) =>
			setSelectedTranslations(res)
		);
	};

	const removeTranslationKey = (translationName, section, key) => {
		removeTranslationKeyService(translationName, section, key).then((res) =>
			setSelectedTranslations(res)
		);
	};

	const updateTranslationKeyField = (translationName, section, key, value, fieldToUpdate) => {
		updateFieldService(translationName, section, key, value, fieldToUpdate).then((res) => {
			console.log(res);
			setSelectedTranslations(res);
		});
	};

	useEffect(() => {
		if (!translations.length) {
			getTranslations();
		}
	}, [translations]);

	const { translationName: trName } = selectedTranslations || {};

	return (
		<div>
			<select onChange={(event) => getTranslations(event.target.selectedIndex)} value={trName}>
				{translations &&
					translations.map((translation) => (
						<option key={translation.translationName} value={translation.translationName}>
							{translation.translationName}
						</option>
					))}
			</select>
			<AddNewTranslation addNewTranslation={addNewTranslation} />
			<div>
				<p>
					Selected Locale: <span>{trName}</span>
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
									translationName={trName}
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
