import express from 'express';
import TranslationModel from './translation.model';

const app = express();

app.post('/translations/add_translation', async (request, response) => {
	const translation = new TranslationModel(request.body);

	try {
		await translation.save();
		response.status(201).send(translation);
	} catch (error) {
		response.status(500).send(error);
	}
});

app.get('/translations/get_translations', async (request, response) => {
	try {
		const translations = await TranslationModel.find({});
		response.status(200).send(translations);
	} catch (error) {
		response.status(500).send(error);
	}
});

app.post('/translations/add_translation_key', async (request, response) => {
	const {
		translationLocale,
		translationSection,
		translationKey,
		translationValue,
		translationDescription
	} = request.body;

	const errorMessage = `Key ${translationKey} already exists in ${translationSection} translations for ${translationLocale}`;
	const errorMessage2 = `Translation section ${translationSection} don't exist`;
	try {
		const translation = await TranslationModel.findOne({
			locale: translationLocale,
			translations: {
				$elemMatch: {
					sectionName: translationSection,
					'translationKeys.key': translationKey
				}
			}
		});

		if (translation) {
			response.status(422).send({
				errorMessage
			});
		} else {
			// the update
			const newTranslationKey = {
				key: translationKey,
				value: translationValue,
				description: translationDescription
			};
			TranslationModel.updateOne(
				{ locale: translationLocale, 'translations.sectionName': translationSection },
				{
					$push: { 'translations.$.translationKeys': newTranslationKey }
				},
				(err, doc) => {
					if (doc.modifiedCount) {
						response.status(201).send('created');
					} else {
						response.status(422).send({
							errorMessage2
						});
					}
				}
			);
		}
	} catch (error) {
		response.status(500).send(error);
	}
});

app.delete('/translations/remove_translation_key', async (request, response) => {
	const { translationLocale, translationSection, translationKey } = request.body;
	const errorMessage = `Key ${translationKey} do not exist in ${translationSection} translations for ${translationLocale}`;

	try {
		TranslationModel.updateOne(
			{ locale: translationLocale, 'translations.sectionName': translationSection },
			{
				$pull: { 'translations.$.translationKeys': { key: translationKey } }
			},
			(err, doc) => {
				if (doc.modifiedCount) {
					response.status(200).send('ok');
				} else {
					response.status(404).send(errorMessage);
				}
			}
		);
	} catch (error) {
		response.status(500).send(error);
	}
});

app.patch('/translations/update_translation_key', async (request, response) => {
	const { translationLocale, translationSection, translationKey, newFieldValue, fieldToUpdate } =
		request.body;

	try {
		await TranslationModel.findOneAndUpdate(
			{
				locale: translationLocale,
				'translations.sectionName': translationSection
			},
			{
				$set: { [`translations.$.translationKeys.$[arr].${fieldToUpdate}`]: newFieldValue }
			},
			{
				arrayFilters: [{ 'arr.key': translationKey }]
			}
		);

		response.status(200).send('ok');
	} catch (error) {
		response.status(500).send(error);
	}
});

export default app;
