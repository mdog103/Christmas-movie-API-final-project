const { Sequelize, DataTypes } = require("sequelize");
 const {sequelize} = require("../connecting.js")
const reviews = sequelize.define('reviews',{id:{
     type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
},
movieID:{type:DataTypes.INTEGER,
    allowNull:false
},
userID:{type:DataTypes.INTEGER,
    allowNull:false

},
rating:{type:DataTypes.INTEGER,
    allowNull:false,
validate:{min:1,max:10}},

reviewText:{type:DataTypes.TEXT,
    allowNull:false,
}})
module.exports ={reviews}