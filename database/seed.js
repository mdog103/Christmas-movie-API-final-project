const{sequelize,christmasMovie,user,reviews} = require("./models/index.js")
const bcrypt = require('bcryptjs');

async function seeddatabase() {
    try {await sequelize.sync({force:true});
         const hashedPassword = await bcrypt.hash('password456', 10)
          const sampleuser = await user.bulkCreate([
            {
                username: 'John Employee',
                email: 'john@company.com',
                password: hashedPassword,
                role: 'admin'
                


            },
            {
                username: 'Sarah Manager',
                email: 'sarah@company.com',
                password: hashedPassword,
                role:'user'
                


            },
            {
                username: 'Mike Admin',
                email: 'mike@company.com',
                password: hashedPassword,
                role:'admin'
                

                
            }
        ]);

        
        
          await christmasMovie.bulkCreate([{title:"homealone",releaseYear:1990,genre:"family christmas comedy"}
            ,{title:"National Lampoons christmas Vacation",releaseYear:1989,genre:"christmas comedy"},
            {title: "elf", releaseYear:2003, genre:"family christmas comedy"
          }])
          
       await reviews.bulkCreate([{movieID: 1, userID:1, rating: 5, reviewText: "mediocore at best"},
            {movieID: 2, userID:2, rating: 7, reviewText: "decent enough "},{movieID: 3, userID:3, rating: 9, reviewText: "excellent peak cinema. "}
          ])
        console.log('database tables have been seeded');
    } catch (error) {
        console.error('Unable to seed databases tables:', error);
    }
}

seeddatabase();