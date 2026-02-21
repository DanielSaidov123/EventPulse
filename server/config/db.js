import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URL);
const dbName = process.env.DB_NAME;

let db;

// collections
let usersCollection;
let eventsCollection;
let ticketsCollection;

export async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas");

    db = client.db(dbName);

    usersCollection = db.collection("Users");
    eventsCollection = db.collection("Events");
    ticketsCollection = db.collection("Tickets");

  } catch (err) {
    console.error("DB connection failed:", err);
    process.exit(1);
  }
}

// getters
export function getUsersCollection() {
  if (!usersCollection) throw new Error("DB not initialized");
  return usersCollection;
}

export function getEventsCollection() {
  if (!eventsCollection) throw new Error("DB not initialized");
  return eventsCollection;
}

export function getTicketsCollection() {
  if (!ticketsCollection) throw new Error("DB not initialized");
  return ticketsCollection;
}
