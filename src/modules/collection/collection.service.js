import { db } from '../../DB/connection.js';
import {Router} from 'express';

export const createBooks = async (req, res) => {
  try {
    await db.createCollection('books', {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1,
              description: "Must be a non-empty string"
            }
          }
        }
      }
    });
    res.json({ ok: "1" });
  } catch (err) {
    res.status(500).send(err.message);
  }
}


export const createAuthor = async (req, res) => {
  try {
    const result = await db.collection('authors').insertOne({ name: 'Author X' });
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}


export const createLog =  async (req, res) => {
  try {
    await db.createCollection('logs', {
      ccollectionRoutered: true,
      size: 1024 * 1024 // 1MB
    });
    res.json({ message: "CcollectionRoutered collection 'logs' created" });
  } catch (err) {
    res.status(500).send(err.message);
  }
}


export const createIndex = async (req, res) => {
  try {
    const result = await db.collection('books').createIndex({ title: 1 });
    res.json({ message: `Index created: ${result}` });
  } catch (err) {
    res.status(500).send(err.message);
  }
}

