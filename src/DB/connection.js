import {MongoClient} from 'mongodb';
let uri = "mongodb://127.0.0.1:27017";

let client = new MongoClient(uri);
client.connect()
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch(err => {
        console.error("Failed to connect to MongoDB", err);
    });

export let db = client.db('assignment7'); // Replace 'mydatabase' with your database name



