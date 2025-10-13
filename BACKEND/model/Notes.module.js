const mongoose = require("mongoose");

const NotesSchema = mongoose.Schema({
    userId: String,
    title: String,
    note: String,
    category: []
},{
    versionKey: false
})

const NotesModel = mongoose.model("note",NotesSchema);

module.exports = {NotesModel}