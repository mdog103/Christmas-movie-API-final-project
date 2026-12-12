const { Sequelize, DataTypes } = require("sequelize");
; const {sequelize} = require("../connecting.js")
const user = sequelize.define('user',{id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username:{
    type:DataTypes.STRING,
    allowNull:false,
    unique:true
  },
  email:{type:DataTypes.STRING,
    allowNull:false,
    unique:true

  }
})
module.exports ={user}