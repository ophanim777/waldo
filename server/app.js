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

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
 console.log(`Server running on ${PORT}`);
});