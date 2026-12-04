import express, { type Express, urlencoded } from 'express';
import router from './routes.ts';

const app: Express = express();

app.use(urlencoded({ extended: false }));
app.use(router);

export default app;
