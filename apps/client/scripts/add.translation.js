import path from 'path';
import fs from 'fs';
import { exec } from 'child_process';
import { capitalizeFirstLetter } from '../utils/strings';
import { LOCALES } from '../i18n/locales';
import { messages } from '../i18n/messages';

const CURRENT_WORKING_DIR = process.cwd();
const translationName = process.argv[process.argv.length - 2];

const addTranslation = async (folderPath) => {
	const translationModel = {
		atoms: {
			Atom: 'json',
			index: 'js'
		},
		common: {
			Common: 'json',
			index: 'js'
		},
		molecules: {
			Molecule: 'json',
			index: 'js'
		},
		organisms: {
			Organism: 'json',
			index: 'js'
		},
		pages: {
			Page: 'json',
			index: 'js'
		},
		index: 'js'
	};
	const globalIndexModel = `import { flatten } from 'flat';
import atoms from './atoms';
import molecules from './molecules';
import organisms from './organisms';
import pages from './pages';
import common from './common';

const Translations = {
\t...common,
\t...atoms,
\t...molecules,
\t...organisms,
\t...pages
};

export default flatten(Translations);
`;

	const removePlural = (word) =>
		word[word.length - 1] === 's' ? word.substring(0, word.length - 1) : word;

	const indexModel = (type) => `import ${capitalizeFirstLetter(
		removePlural(type)
	)} from './${capitalizeFirstLetter(removePlural(type))}.json';

export default {
\t${capitalizeFirstLetter(removePlural(type))}
};
`;

	const jsonModel = (type) => `{
\t"example": "${capitalizeFirstLetter(removePlural(type))}"
}
`;

	fs.mkdirSync(folderPath, {
		recursive: true
	});

	// Creating files
	Object.keys(translationModel).forEach((key) => {
		if (typeof translationModel[key] === 'object') {
			fs.mkdirSync(folderPath + key, {
				recursive: true
			});

			Object.keys(translationModel[key]).forEach((key1) => {
				fs.writeFileSync(
					`${folderPath}${key}/${key1}.${translationModel[key][key1]}`,
					translationModel[key][key1] === 'json' ? jsonModel(key) : indexModel(key),
					'utf8'
				);
			});
		} else {
			fs.writeFileSync(`${folderPath + key}.${translationModel[key]}`, globalIndexModel, 'utf8');
		}
	});

	const existingTranslations = [];
	fs.readdir(
		path.join(CURRENT_WORKING_DIR, `client/i18n/`),
		{ withFileTypes: true },
		(err, files) => {
			if (err) {
				throw err;
			}

			files
				.filter((item) => item.isDirectory())
				.forEach((item) => existingTranslations.push(item.name));

			if (!existingTranslations.includes(translationName)) {
				existingTranslations.push(translationName);
			}

			const getLocalFromTranslationName = (name) => name.split('_')[0];
			// Creating locales.js
			const localesObj = LOCALES;
			localesObj[translationName.toUpperCase()] = getLocalFromTranslationName(translationName);
			fs.writeFileSync(
				path.join(CURRENT_WORKING_DIR, 'client/i18n/locales.js'),
				`export const LOCALES =${JSON.stringify(localesObj)}`,
				'utf8'
			);

			// Creating messages.js
			const camelCaseTranslationName = (translationNameToCamelCase) =>
				translationNameToCamelCase
					.split('_')
					.map((e, i) => (i === 1 ? capitalizeFirstLetter(e) : e))
					.join('');

			messages[`LOCALES.${translationName.toUpperCase()}`] = `'./${camelCaseTranslationName(
				translationName
			)}'`;

			fs.writeFileSync(
				path.join(CURRENT_WORKING_DIR, 'client/i18n/messages.js'),
				`import { LOCALES } from './locales';
			${existingTranslations
				.map(
					(existingTranslation) =>
						`import ${camelCaseTranslationName(
							existingTranslation
						)} from './${existingTranslation}'`
				)
				.join('\n')}

			export const messages = {
			${existingTranslations
				.map(
					(existingTranslation) =>
						`[LOCALES.${existingTranslation.toUpperCase()}]: ${camelCaseTranslationName(
							existingTranslation
						)}`
				)
				.join(',\n')}
			}
			`,
				'utf8'
			);
		}
	);

	// Prettify
	exec(
		`prettier --write "${path.join(CURRENT_WORKING_DIR, 'client/i18n/**/*.js')}"`,
		(error, stdout, stderr) => {
			if (error) {
				console.log(`error: ${error.message}`);
				return;
			}
			if (stderr) {
				console.log(`stderr: ${stderr}`);
				return;
			}
			console.log(`stdout: ${stdout}`);
		}
	);
};

if (translationName) {
	addTranslation(path.join(CURRENT_WORKING_DIR, `client/i18n/${translationName}/`));
} else {
	console.log('Translation name is mission. Example: en_us');
}
