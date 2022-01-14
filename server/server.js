import express from 'express';
import path from 'path';
import devBundle from './devBundle';

import clientTemplate from './templates/clientTemplate';
import translationsTemplate from './templates/translationsTemplate';

const app = express();
devBundle.compile(app);

const CURRENT_WORKING_DIR = process.cwd();

app.use('/dist', express.static(path.join(CURRENT_WORKING_DIR, 'dist')));

app.get('/', (req, res) => {
  res.status(200).send(clientTemplate());
});

app.get('/server/translations', (req, res) => {
  res.status(200).send(translationsTemplate());
});

app.get('/server/health', (req, res) => {
  res.status(200).end('Hello server');
});

const port = process.env.APP_PORT || 3000;
app.listen(port);
