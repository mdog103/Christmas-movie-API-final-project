const express = require('express');
const app = express();
const christmasMovie = require("./routes/christmasmovies.js")
const user = require("./routes/users.js")
const reviews = require("./routes/reviews.js")
const logger = require("./middleware/logger.js")
const errorhandler = require("./middleware/errorhandler.js")
app.use(logger)
app.use(express.json());
app.use("/api/christmasmovies",christmasMovie)
app.use("/api/users",user)
app.use("/api/reviews",reviews)
app.use(errorhandler)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});