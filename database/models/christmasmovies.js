const {  DataTypes } = require("sequelize");
; const {sequelize} = require("../connecting.js")
const christmasMovie = sequelize.define('christmasmovie',{id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
title:{ type: DataTypes.STRING,
    allowNull: false
  },
  releaseYear:{type:DataTypes.INTEGER,
    allowNull:false
  },
  genre:{type:DataTypes.STRING,
    allowNull:false
  }
})
module.exports = {christmasMovie}
