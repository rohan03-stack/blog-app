const mongoose = require('mongoose');

require('dotenv').config();

const Connection = mongoose.connect(process.env.MongoDb_Url);

module.exports = { Connection };