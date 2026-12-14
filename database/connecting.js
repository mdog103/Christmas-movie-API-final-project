const { Sequelize } = require("sequelize");
const sequelize = new Sequelize({dialect:"sqlite",storage:process.env.NODE_ENV==="test"?":memory:":"christmasmovies.sqlite"});
 module.exports = {sequelize}

