
import { db } from '../../DB/connection.js';
import {Router} from 'express';

export const createBook = async (req, res) => {
  try {
    const result = await db.collection('books').insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const addBatch =  async (req, res) => {
  try {
    const result = await db.collection('books').insertMany(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}


export const updateBook =  async (req, res) => {
  try {
    const result = await db.collection('books').updateOne(
      {title:req.body.title},
      { $set: req.body.updateFields },
    );
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBookByTitle = async (req, res) => {
  try {
    const book = await db.collection('books').findOne({ title: "Brave New World" });
    res.json(book);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBooks = async (req, res) => {
  try {
    const books = await db.collection('books').find({ year: { $gte: 1990, $lte: 2010 } }).toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBookGenre =  async (req, res) => {
  try {
    const books = await db.collection('books').find({ genres: "Science Fiction" }).toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBooksSkipLimit =  async (req, res) => {
  try {
    const books = await db.collection('books')
      .find({})
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBooksYearInteger =  async (req, res) => {
  try {
    const books = await db.collection('books')
      .find({})
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBooksExcludeGenres = async (req, res) => {
  try {
    const books = await db.collection('books').find({
      genres: { $nin: ["Horror", "Science Fiction"] }
    }).toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const getBooksDeleteBefore2000 = async (req, res) => {
  try {
    const result = await db.collection('books').deleteMany({ year: { $lt: 2000 } });
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const agg1 = async (req, res) => {
  try {
    const books = await db.collection('books').aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } }
    ]).toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const agg2 = async (req, res) => {
  try {
    const books = await db.collection('books').aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ]).toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}

export const agg3 =  async (req, res) => {
  try {
    const books = await db.collection('books').aggregate([
      { $unwind: "$genres" }
    ]).toArray();
    res.json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
}