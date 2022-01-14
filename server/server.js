import express from 'express';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { createWriteStream } from 'fs';
import path from 'path';
import cors from 'cors';
import mongoose from 'mongoose';

import dbConfig from './db/db.config';
import devBundle from './devBundle';
import indexRouters from './routes/base.router';
import templateRouters from './routes/templates.router';
import { CURRENT_WORKING_DIR } from './constants';
import translationsController from './db/translation/translations.controller';

const app = express();

// morgan logger
const accessLogStream = createWriteStream(
  path.join(CURRENT_WORKING_DIR, 'server/logs/access.log'),
  {
    flags: 'a'
  }
);
app.use(morgan('combined', { stream: accessLogStream }));

// cors config
const corsOptions = {
  origin: 'http://localhost:8081'
};

app.use(cors(corsOptions));

// config express
// parse requests of content-type - application/json
app.use(express.json());
// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

devBundle.compile(app);

// Routes
app.use('/', indexRouters);
app.use('/', templateRouters);

// Database
// connect to db
// ${dbUserName}:${dbUserPassword}
mongoose.connect(dbConfig.uri, {
  useNewUrlParser: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error: '));
db.once('open', () => {
  console.log('Connected successfully');
});

app.use(translationsController);

const port = process.env.APP_PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
