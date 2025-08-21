import {Router} from 'express';
import { db } from '../../DB/connection.js';
import { createLog, aggJoinLogs } from './logs.service.js';

const logRouter = Router();

logRouter.post('/logs', createLog);

logRouter.get('/books/agg-join-logs', aggJoinLogs);


export default logRouter; ;

