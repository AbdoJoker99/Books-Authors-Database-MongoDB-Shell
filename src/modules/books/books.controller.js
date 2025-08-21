import {Router} from 'express';

import { createBook, addBatch , updateBook , getBookByTitle, getBooks,getBookGenre , getBooksSkipLimit,getBooksYearInteger ,getBooksExcludeGenres,getBooksDeleteBefore2000,agg1,agg2,agg3} from './books.service.js';

const bookRouter = Router();

bookRouter.post('/collection/book',createBook );

bookRouter.post('/books/batch', addBatch );

bookRouter.patch('/books/Future',updateBook);

bookRouter.get('/books/title', getBookByTitle);

bookRouter.get('/books', getBooks);

bookRouter.get('/books/genre-scifi',getBookGenre);

bookRouter.get('/books/paginated',getBooksSkipLimit);

bookRouter.get('/books/year-integer', getBooksYearInteger);

bookRouter.get('/books/exclude-genres', getBooksExcludeGenres);

bookRouter.delete('/books/delete-before-2000',getBooksDeleteBefore2000); 

bookRouter.get('/books/agg-after-2000', agg1);

bookRouter.get('/books/agg-project', agg2);

bookRouter.get('/books/agg-unwind-genres', agg3);


export default bookRouter;