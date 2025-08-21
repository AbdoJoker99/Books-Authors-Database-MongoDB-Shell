import express from 'express';
import { db } from './src/DB/connection.js';
import collectionRouter from './src/modules/collection/collection.controller.js';
import bookRouter from './src/modules/books/books.controller.js';
import logRouter from './src/modules/logs/logs.controller.js';

import { Router } from 'express';

const app = express();

app.use(express.json());

app.use("/collection", collectionRouter);
app.use("/books", bookRouter);
app.use("/logs",logRouter)

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Welcome to the Book Collection API');
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
