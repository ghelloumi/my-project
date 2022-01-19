import { useEffect, useState } from 'react';
import styled from 'styled-components';
import TableBody from './Components/TableBody';
import newLocaleFixture from './newLocaleFixture.json';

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

const TRANSLATIONS_SECTIONS = ['Common', 'Atoms', 'Molecules', 'Organisms', 'Pages'];
const TRANSLATIONS_TABLE_TITLES = ['Key', 'Value', 'Description'];

const App = () => {
	const [translations, setTranslations] = useState([]);
	const [selectedTranslations, setSelectedTranslations] = useState('');
	const [newLocale, setNewLocale] = useState('');

	const getTranslations = async () => {
		try {
			const myHeaders = new Headers();
			const params = {
				method: 'GET',
				headers: myHeaders,
				mode: 'cors',
				cache: 'default'
			};

			const response = await fetch('/translations/get_translations', params);
			const data = await response.json();
			setTranslations(data);
			setSelectedTranslations(data[0]);
		} catch (e) {
			console.error(e);
		}
	};

	useEffect(() => {
		if (!translations.length) {
			getTranslations();
		}
	}, [translations]);

	const onLocaleSelect = (event) => {
		setSelectedTranslations(
			translations.find((translation) => translation.locale === event.target.value)
		);
	};

	const addTranslation = async () => {
		if (newLocale) {
			try {
				const params = {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					mode: 'cors',
					cache: 'default',
					body: JSON.stringify({
						...newLocaleFixture,
						locale: newLocale
					})
				};

				await fetch('/translations/add_translation', params);
			} catch (e) {
				console.error(e);
			}
			getTranslations();
		}
	};

	return (
		<div>
			<select onChange={onLocaleSelect} value={selectedTranslations.locale}>
				{translations.map((translation) => (
					<option key={translation.locale} value={translation.locale}>
						{translation.locale}
					</option>
				))}
			</select>
			<div>
				Add Translation:
				<input value={newLocale} onChange={(event) => setNewLocale(event.target.value)} />
				<button onClick={addTranslation}>Add new translation</button>
			</div>
			<div>
				<p>
					Selected Locale: <span>{selectedTranslations.locale}</span>
				</p>
				<p>Translations:</p>
				{selectedTranslations &&
					TRANSLATIONS_SECTIONS.map((translationSection) => (
						<div key={translationSection} className="Translations__container">
							<p>{translationSection}</p>
							<TranslationsTable
								className="Translations__Table"
								width="100%"
								cellPadding="0"
								cellSpacing="0">
								<thead>
									<tr>
										{TRANSLATIONS_TABLE_TITLES.map((translationsTableTitle) => (
											<th key={translationsTableTitle}>{translationsTableTitle}</th>
										))}
									</tr>
								</thead>
								<TableBody
									selectedTranslations={selectedTranslations}
									translationSection={translationSection}
									getTranslations={getTranslations}
								/>
							</TranslationsTable>
						</div>
					))}
			</div>
		</div>
	);
};

export default App;
