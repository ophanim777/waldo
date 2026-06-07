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

exports.validateCharacter = async (req, res) => {
 try {

   const {
     characterName,
     x,
     y
   } = req.body;

   const character =
     await prisma.character.findFirst({
       where: {
         name: characterName
       }
     });

   if (!character) {
     return res.status(404).json({
       message: "Character not found"
     });
   }

   const withinX =
     Math.abs(x - character.x);

   const withinY =
     Math.abs(y - character.y);

   const success =
     withinX <= character.tolerance &&
     withinY <= character.tolerance;

   res.json({
     success,
     character
   });

 } catch (error) {
   res.status(500).json({
     error: error.message
   });
 }
};