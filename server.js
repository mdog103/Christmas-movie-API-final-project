const express = require('express');
const {sequelize} = require('./database/models/index.js')
const app = express();
const christmasMovie = require("./routes/christmasmovies.js")
const user = require("./routes/users.js")
const reviews = require("./routes/reviews.js")
const logger = require("./middleware/logger.js")
const errorhandler = require("./middleware/errorhandler.js");
const Test = require('supertest/lib/test.js');
app.use(logger)
app.use(express.json());
app.use("/api/christmasmovies",christmasMovie)
app.use("/api/users",user)
app.use("/api/reviews",reviews)
app.use(errorhandler)
const PORT = process.env.PORT || 3000;
async function startserver() {try {await sequelize.authenticate()
    app.listen (PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`)});
} catch (error) {
        console.error('database connection failed:', error)}};
         if(process.env.NODE_ENV!=="test")
        {startserver();}
         module.exports = app
       

