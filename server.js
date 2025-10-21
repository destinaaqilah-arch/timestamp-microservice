const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.static("public")); // folder public berisi index.html

const PORT = process.env.PORT || 3000;

// Route utama tampilkan index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API utama: /api/:date?
app.get("/api/:date?", (req, res) => {
  const { date } = req.params;

  // Tanpa parameter -> waktu sekarang
  if (!date) {
    const now = new Date();
    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString(),
    });
  }

  // Jika parameter hanya angka -> timestamp (ms)
  const isNumeric = /^\d+$/.test(date);
  let dateObj;

  if (isNumeric) {
    dateObj = new Date(Number(date));
  } else {
    dateObj = new Date(date);
  }

  // Jika invalid
  if (dateObj.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Return hasil
  return res.json({
    unix: dateObj.getTime(),
    utc: dateObj.toUTCString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

