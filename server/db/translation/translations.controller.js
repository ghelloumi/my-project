import express from 'express';
import TranslationModel from './translation.model';

const app = express();

app.post('/add_translation', async (request, response) => {
	const translation = new TranslationModel(request.body);

	try {
		await translation.save();
		response.send(translation);
	} catch (error) {
		response.status(500).send(error);
	}
});

app.get('/translations', async (request, response) => {
	const translations = await TranslationModel.find({});

	try {
		response.send(translations);
	} catch (error) {
		response.status(500).send(error);
	}
});

export default app;
