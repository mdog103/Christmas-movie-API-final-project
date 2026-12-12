const { Sequelize } = require("sequelize");
const sequelize = new Sequelize({dialect:"sqlite",storage:"christmasmovies.sqlite"});
 module.exports = {sequelize}

