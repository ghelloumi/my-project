import express from 'express';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { createWriteStream } from 'fs';
import path from 'path';

import devBundle from './devBundle';
import indexRouters from './routes/base.router';
import templateRouters from './routes/templates.router';
import { CURRENT_WORKING_DIR } from './constants';

const app = express();

// morgan logger
const accessLogStream = createWriteStream(path.join(CURRENT_WORKING_DIR, 'logs/access.log'), {
  flags: 'a'
});
app.use(morgan('combined', { stream: accessLogStream }));

// config express
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

devBundle.compile(app);

// Routes
app.use('/', indexRouters);
app.use('/', templateRouters);

const port = process.env.APP_PORT || 3000;
app.listen(port);
