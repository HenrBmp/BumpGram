import express, { type Express, json, urlencoded } from 'express';
import router from './routes.ts';

const app: Express = express();

app.use(json());
app.use(urlencoded({ extended: false }));
app.use('/api', router);

export default app;
