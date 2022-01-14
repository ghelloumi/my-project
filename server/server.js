import express from 'express';
import devBundle from './devBundle';

import indexRouters from './routes/base.router';
import templateRouters from './routes/templates.router';

const app = express();
devBundle.compile(app);

// Routes
app.use('/', indexRouters);
app.use('/', templateRouters);

const port = process.env.APP_PORT || 3000;
app.listen(port);
