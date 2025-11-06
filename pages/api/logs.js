// pages/api/logs.js
import clientPromise from "../../lib/mongodb";

export default async function handler(req, res) {
  if (!process.env.MONGODB_URI) {
    return res.status(200).json({ logs: [], note: "MONGODB_URI not configured" });
  }
  try {
    const client = await clientPromise;
    const db = client.db("cogniverse");
    const col = db.collection("conversations");
    const logs = await col.find().sort({ createdAt: -1 }).limit(30).toArray();
    return res.status(200).json({ logs });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "db error" });
  }
}
