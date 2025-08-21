
import { db } from '../../DB/connection.js';
import {Router} from 'express';

export const createLog =  async (req, res) => {
  try {
    const result = await db.collection('logs').insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const aggJoinLogs =  async (req, res) => {
  try {
    const result = await db.collection('books').aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "title",
          foreignField: "bookTitle",
          as: "bookLogs"
        }
      }
    ]).toArray();
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}