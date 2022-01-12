import express from 'express';
import path from 'path';
import devBundle from './devBundle';

import template from '../template';

const app = express();
devBundle.compile(app);

const CURRENT_WORKING_DIR = process.cwd();

app.use('/dist', express.static(path.join(CURRENT_WORKING_DIR, 'dist')));

app.get('/', (req, res) => {
  res.status(200).send(template());
});

app.get('/server/health', (req, res) => {
  res.status(200).end('Hello server');
});

const port = process.env.APP_PORT || 3000;
app.listen(port);
