const{sequelize,christmasMovie,user,reviews} = require("./models/index.js")
async function seeddatabase() {
    try {
         
        await sequelize.sync({force:true});
        
          await christmasMovie.bulkCreate([{title:"homealone",releaseYear:1990,genre:"family christmas comedy"}
            ,{title:"National Lampoons christmas Vacation",releaseYear:1989,genre:"christmas comedy"},
            {title: "elf", releaseYear:2003, genre:"family christmas comedy"
          }])
          await user.bulkCreate([{username:"mikestone499", email:"mikestone597@example.com"},{username:"dave void", email:"davevoid667@example.com"},{username:"mitch beverley",email:"mitchbeverley889@example.com"}])
          await reviews.bulkCreate([{movieID: 1, userID:1, rating: 5, reviewText: "mediocore at best"},
            {movieID: 2, userID:2, rating: 7, reviewText: "decent enough "},{movieID: 3, userID:3, rating: 9, reviewText: "excellent peak cinema. "}
          ])
        console.log('database tables have been seeded');
    } catch (error) {
        console.error('Unable to seed databases tables:', error);
    }
}

seeddatabase();