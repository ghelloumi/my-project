import express from 'express';
import clientTemplate from '../../apps/client/template';
import translationsTemplate from '../../apps/translations/translation.template';

const router = express.Router();

router.get(process.env.APP_ROUTES_CLIENT_APP || '/', (req, res) => {
	res.status(200).send(clientTemplate());
});

router.get(process.env.APP_ROUTES_TRANSLATIONS_APP || '/server/translations', (req, res) => {
	res.status(200).send(translationsTemplate());
});

export default router;
