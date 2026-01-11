const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());

/* =========================
   SEARCH CHARACTERS
   ========================= */
app.get("/api/anime/search", async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) {
      return res.status(400).json({ error: "Query required" });
    }

    const response = await axios.get(
      `https://api.jikan.moe/v4/characters?q=${q}&limit=10`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch characters" });
  }
});

/* =========================
   GET ALL ANIME (PAGINATED)
   ========================= */
app.get("/api/anime/all", async (req, res) => {
  try {
    const page = req.query.page || 1;

    const response = await axios.get(
      `https://api.jikan.moe/v4/anime?page=${page}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load anime list" });
  }
});

/* =========================
   CHARACTER DETAILS
   ========================= */
app.get("/api/character/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.jikan.moe/v4/characters/${req.params.id}/full`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load character info" });
  }
});

/* =========================
   START SERVER (ONLY ONCE)
   ========================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
