import express from 'express';
import path from 'path';
import { CURRENT_WORKING_DIR } from '../constants';

const baseRouter = express.Router();

baseRouter.get('/dist', express.static(path.join(CURRENT_WORKING_DIR, 'dist')));
baseRouter.get('/server/health', (req, res) => {
	res.status(200).end('Hello server');
});

export default baseRouter;
