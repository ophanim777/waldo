const prisma = require("../lib/prisma");

exports.startGame = async (req, res) => {
 try {
   const game = await prisma.game.create({
     data: {}
   });

   res.json(game);
 } catch (error) {
   res.status(500).json({
     error: error.message
   });
 }
};