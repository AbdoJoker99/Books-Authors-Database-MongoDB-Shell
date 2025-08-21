import {Router} from 'express';

import { createBooks, createAuthor, createLog, createIndex } from './collection.service.js';

const collectionRouter = Router();

collectionRouter.post('/collection/books', createBooks );

collectionRouter.post('/collection/authors',createAuthor );

collectionRouter.post('/collection/logs/collectionRoutered',createLog);


collectionRouter.post('/collection/books/index',createIndex );

export default collectionRouter;

