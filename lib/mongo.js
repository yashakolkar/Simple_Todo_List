import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI not found");
}

let clientPromise;

if (!global.mongoClient) {
  const client = new MongoClient(uri);
  global.mongoClient = client.connect().then((client) => {
    console.log("✅ MongoDB connected successfully");
    return client;
  });
}

clientPromise = global.mongoClient;

export default clientPromise;
