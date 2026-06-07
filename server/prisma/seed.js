const prisma = require("../lib/prisma");

async function main() {

 const image =
   await prisma.image.create({
     data: {
       title: "Waldo Level 1",
       imageUrl: "/images/waldo.jpg"
     }
   });

 /* dummy data
 await prisma.character.createMany({
   data: [
     {
       name: "Waldo",
       x: 42.3,
       y: 66.8,
       imageId: image.id
     },

     {
       name: "Wizard",
       x: 23.1,
       y: 48.5,
       imageId: image.id
     },

     {
       name: "Wilma",
       x: 74.6,
       y: 33.2,
       imageId: image.id
     }
   ]
 });
*/
 console.log("Seeding complete");
}

main();