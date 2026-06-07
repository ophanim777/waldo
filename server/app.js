require("dotenv").config();

const express = require("express");
const cors = require("cors");

const gameRoutes = require("./routes/gameRoutes");
const scoreRoutes = require("./routes/scoreRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/game", gameRoutes);

app.use("/api/scores", scoreRoutes);

app.get("/", (req, res) => {
  console.log("ROOT ROUTE HIT");
  res.send("Where's Waldo API Running");
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
  console.log("Address:", server.address());
});