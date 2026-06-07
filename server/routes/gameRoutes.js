const router = require("express").Router();

const {
 startGame,
 validateCharacter
} = require("../controllers/gameController");

router.post("/start", startGame);

router.post("/validate", validateCharacter);

module.exports = router;