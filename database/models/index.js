const {sequelize} = require("../connecting.js")
const {christmasMovie} = require("./christmasmovies.js")
const{user} = require("./users.js")
const{reviews} = require("./reviews.js")
user.hasMany(reviews, { foreignKey: 'userID' });
reviews.belongsTo(christmasMovie, { foreignKey: 'movieID' })
christmasMovie.hasMany(reviews, { foreignKey: 'movieID' })
reviews.belongsTo(user,{foreignKey:'userID'})
module.exports = {reviews,user,sequelize,christmasMovie}
