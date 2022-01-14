import express from 'express';
import clientTemplate from '../templates/clientTemplate';
import translationsTemplate from '../templates/translationsTemplate';

const router = express.Router();

router.get('/', (req, res) => {
	res.status(200).send(clientTemplate());
});

router.get('/server/translations', (req, res) => {
	res.status(200).send(translationsTemplate());
});

export default router;
