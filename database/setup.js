
const {sequelize} = require("./models/index.js")
async function setupdatabase() {
    try {
        
        await sequelize.sync();
        console.log('database tables have been initialized');
    } catch (error) {
        console.error('Unable to initialize databases:', error);
    }
}

setupdatabase();
