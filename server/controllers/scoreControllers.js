const prisma = require("../lib/prisma");

exports.createScore = async (req, res) => {

 try {

   const {
     playerName,
     time,
     imageId
   } = req.body;

   const score =
     await prisma.score.create({
       data: {
         playerName,
         time,
         imageId
       }
     });

   res.status(201).json(score);

 } catch (error) {
   res.status(500).json({
     error: error.message
   });
 }

};