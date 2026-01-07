const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const axios = require("axios");

console.log("SERVER FILE LOADED");

dotenv.config();

const app = express();
app.use(cors());

// MongoDB (can stay even if unused)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

/* ===============================
   1️⃣ OLD CHARACTER SEARCH ROUTE
================================ */
app.get("/api/anime/search", async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.json({ data: [] });

    const response = await axios.get(
      `https://api.jikan.moe/v4/characters?q=${encodeURIComponent(query)}`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch anime data" });
  }
});

app.get("/api/anime/by-anime", async (req, res) => {
  console.log("BY-ANIME ROUTE HIT:", req.query.q);

  try {
    const q = req.query.q;
    if (!q) return res.json({ data: [] });

    // Step A: Search anime
    const animeRes = await axios.get(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&limit=1`
    );

    if (!animeRes.data.data.length) {
      return res.json({ data: [] });
    }

    const animeId = animeRes.data.data[0].mal_id;

    // Step B: Get characters of that anime
    const charRes = await axios.get(
      `https://api.jikan.moe/v4/anime/${animeId}/characters`
    );

    res.json({ data: charRes.data.data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch anime characters" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});/* ===============================
   GET ALL ANIME (WORLDWIDE)
================================ */
app.get("/api/anime/all", async (req, res) => {
  try {
    const page = req.query.page || 1;

    const response = await axios.get(
      `https://api.jikan.moe/v4/anime?page=${page}`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to load anime list" });
  }
});
app.get("/api/character/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.jikan.moe/v4/characters/${req.params.id}/full`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to load character info" });
  }
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});



