const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

const client = new MongoClient("mongodb://localhost:27017");

let collection;

async function start() {
  await client.connect();
  console.log("✅ Connecté à MongoDB (API)");

  const db = client.db("traffic");
  collection = db.collection("sensors");

  app.listen(3000, () => {
    console.log("🚀 Server: http://localhost:3000");
  });
}

app.get("/sensors", async (req, res) => {
  const data = await collection.find().toArray();
  res.json(data);
});

start();