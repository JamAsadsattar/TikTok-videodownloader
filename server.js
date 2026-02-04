const express = require("express");
const axios = require("axios");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/download", async (req, res) => {
  const url = req.query.url;

  if (!url) {
    return res.json({ error: "TikTok URL is required" });
  }

  try {
    // Free public API (for learning)
    const api = `https://tikwm.com/api/?url=${encodeURIComponent(url)}`;
    const response = await axios.get(api);

    res.json({
      video: response.data.data.play
    });
  } catch (err) {
    res.json({ error: "Failed to fetch video" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
