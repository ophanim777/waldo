const router = require("express").Router();

const {
 startGame,
 validateCharacter,
 finishGame
} = require("../controllers/gameController");

router.post("/start", startGame);

router.post("/validate", validateCharacter);

router.post("/finish", finishGame);

module.exports = router;