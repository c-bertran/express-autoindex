import express from 'express';
import autoindex from './dist/index.es.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/public', autoindex('.'));

app.listen(PORT, () => console.log(`server is running at ${PORT}`));
