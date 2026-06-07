const router = require("express").Router();

const {
 createScore,
 getScores
} = require("../controllers/scoreController");

router.get("/", getScores);

router.post("/", createScore);

module.exports = router;