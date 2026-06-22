require ('dotenv').config()
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors=require('cors');
const jwt=require('jsonwebtoken');

const app = express();
app.use(cors())
app.use(express.json());

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'aitourplannerdb';

let db;
 //Establishing the server connection
async function connectDB() {
    try {
        await client.connect();
        db = client.db(dbName);
        console.log("Connected to MongoDB");
        
        app.listen(5000, () => console.log("server running on port 5000"));
    } catch (err) {
        console.error("Database connection failed:", err);
    }
}
connectDB();

// API GET
app.get('/:collectionName', async (req, res) => {
    const name=req.params.collectionName;
    const result=await db.collection(name).find({}).toArray();
    res.send(result)
});
//API
app.post('/login', async (req, res) => {
  const {username, password } = req.body;
  const user=await db.collection('users').findOne({ name: username });
   if (!user) {
    return res.status(400).json({ error: "User does not exist" });
  }
  const isMatch = (password === user.password);
  if (!isMatch) {
    return res.status(400).json({ error: "Invalid credentials" });
  }
  const playload={
    name:username
  };
  const jwtToken=jwt.sign(playload,"success")
  res.send({jwtToken});
});
//API
app.post('/api/itinerary', async (req, res) => {
    const { destination,budget,duration,interests} = req.body; 
    const prompt = `
    Create a detailed travel plan for a ${duration}-day trip to ${destination}.
    Budget preference is ${budget}. Interests are: ${interests.join(', ')}.

    You must output ONLY a valid JSON object matching this structure:
    {
      "itinerary": [
        {
          "dayNumber": 1,
          "activities": [
            { "title": "Activity name", "description": "Brief text details", "estimatedCostUSD": 20, "timeOfDay": "Morning" }
          ]
        }
      ],
      "hotels": [
        { "name": "Recommended Hotel", "tier": "Budget", "estimatedCostNightUSD": 85, "rating": "4.5/5" }
      ],
      "estimatedBudget": {
        "transport": 120,
        "accommodation": 300,
        "food": 150,
        "activities": 100,
        "total": 670
      },
      "packingList": [
        { "item": "Passport", "category": "Documents", "isPacked": false }
      ]
    }
    Make sure estimates match typical realistic local rates for the specified budgetTier.
  `;
    
    try {
    const apiKey = process.env.GEMINI_API_KEY;
    const url=`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`
    const requestPayload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    };
    const response= await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestPayload)
    })
    const data=await response.json()
    const parsedResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!parsedResponseText) {
      return res.send("Could not extract generation data from response.");
    }
    console.log(parsedResponseText)
    return res.status(201).json(parsedResponseText);

  } catch (error) {
    console.error("Critical AI Generation Error:", error);
    return res.status(500).json({ message: "Fail-safe: API encountered an error processing your trip. Please try again." });
  }
});