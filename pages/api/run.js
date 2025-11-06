// pages/api/run.js
import OpenAI from "openai";
import clientPromise from "../../lib/mongodb";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST requests allowed" });
  }

  const { prompt } = req.body;

  try {
    // 🧠 Call OpenAI Chat Completion
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const result = completion.choices[0].message.content;
    console.log("✅ OpenAI replied:", result);

    // 🗄️ Save to MongoDB
    try {
      const client = await clientPromise;
      const db = client.db("CogniverseDB");
      const collection = db.collection("prompts");
      await collection.insertOne({ prompt, result, createdAt: new Date() });
    } catch (err) {
      console.error("Mongo persist error:", err);
    }

    res.status(200).json({ result });
  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({ error: error.message });
  }
}
