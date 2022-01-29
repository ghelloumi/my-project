import express from 'express';
import ReactDOM from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import clientTemplate from '../../apps/client/template';
import translationsTemplate from '../../apps/translations/translation.template';
import Config from '../../apps/client/config/controllers/Config';

const router = express.Router();

router.get(process.env.APP_ROUTES_TRANSLATIONS_APP || '/api/translations', (req, res) => {
	res.status(200).send(translationsTemplate());
});

router.get('/*', (req, res, next) => {
	const markup = ReactDOM.renderToString(
		<Config>
			<StaticRouter location={req.url} />
		</Config>
	);

	res.send(clientTemplate(markup));
});

export default router;
