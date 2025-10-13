const express = require("express");

const {NotesModel} = require('../model/Notes.module')

const notesRoutes = express.Router();

// read

notesRoutes.get("/",async(req,res) => {
    try{
        const dbData = await NotesModel.find();
        res.status(200).send(dbData)
    }catch(error){
        console.log('error',error);
        res.status(404).send({msg:"not create notes....something went wrong"})
        
    }
});


notesRoutes.post("/create",async(req,res) =>{
    const data =req.body;
    console.log(data)
    let data2 = {...data , ...req.user};
    console.log(data2)
    try{
        const newNotes = await new NotesModel(data2);
        await newNotes.save();
        console.log(newNotes)
        res.send({payload:data2 , msg:"msg send to creation"})
    }catch(err){
        console.log('error');
        res.status(404).send({msg:"not create notes....."})
        
    }
})


notesRoutes.patch("/edit/:noteIDs", async (req, res) => {
    const data = req.body;
    const noteID = req.params.noteIDs;
    const userIDs = req.user.userID;
    const notes = await NotesModel.findOne({ _id: noteID })

    if (userIDs !== notes.userID) {
        res.send(`you're not authorized person`);
    }
    else {
        try {
            let noteUpdate = await NotesModel.findByIdAndUpdate({
                _id: noteID
            }, data);
            res.send({
                msg: `your Task has been updated succesfully ${noteUpdate} with id ${noteID}`,
            });
        } catch (error) {
            console.log('🚀 ~ error:', error);
        }
    }
});

notesRoutes.delete("/delete/:noteIDs", async (req, res) => {
    const data = req.body;
    const noteID = req.params.noteIDs;
    const userIDs = req.user.userID;
    const notes = await NotesModel.findOne({ _id: noteID })

    if (userIDs !== notes.userID) {
        res.send(`you're not authorized person`);
    }
    else {
        try {
            let noteDelete = await NotesModel.findByIdAndDelete({
                _id: noteID
            }, data);
            res.send({
                msg: `your Task has been Deleted succesfully ${noteDelete} with id ${noteID}`,
            });
        } catch (error) {
            console.log('🚀 ~ error:', error);
        }
    }
});

module.exports = { notesRoutes }