const User = require('../models/User');
const Note = require('../models/Note');
const asyncHandler = require('express-async-handler')

const getAllNotes = asyncHandler(async(req, res) => {
    const notes = await Note.find().lean();
    if(!notes?.length){
        return res.status(400).json({message: "No notes have been entered"});
    }

    // Notes with users
    const notesWithUsers = await Promise.all(notes.map(async (note) => {
        const user = await User.findById(note.user).lean().exec();
        return {...note, username: user.username };
    }))
    
    res.json({notesWithUsers});
})

const createNote = asyncHandler(async(req, res) => {
    const { title, text, user } = req.body;
    if(!title || !text || !user){
        return res.status(400).json({message: "All fields required!"});
    }
    const noteExists = await Note.findOne({title}).collation({ locale: 'en', strength: 2}).lean().exec();
    if(noteExists){
        return res.status(409).json({message: "Note already exists"});
    }

    const note = await Note.create({title, text, user})
    note.save();
    res.status(200).json({message: "Note created!"});
})

const updateNote = asyncHandler(async(req, res) => {
    const { id, title, text, user, completed } = req.body;
    if(!id || !title || !text || !user || typeof completed !== 'boolean' ){
        return res.status(400).json({message: "All fields required!"});
    }
    const note = await Note.findById(id).exec();
    if(!note){
        return res.status(400).json({message: "Note does not exist"});
    }

    const duplicate = await Note.findOne({title}).collation({ locale: 'en', strength: 2}).lean().exec();
    if(duplicate && duplicate?._id.toString() !== id){
        return res.status(409).json({message: "Note already exists"})
    }

    note.title = title;
    note.text = text;
    note.user = user;
    note.completed = completed;
    const updatedNote = await note.save();

    res.status(200).json({message: `Note ${updatedNote.title} updated!`});
})

const deleteNote = asyncHandler(async(req, res) => {
    const { id } = req.body;

    if(!id){
        return res.status(400).json({message: "Note ID required"});
    }

    const note = await Note.findById(id).exec();
    if(!note){
        return res.status(400).json({message: "Note does not exist"});
    }

    const result = await note.deleteOne()

    const reply = `Note '${result.title}' with ID ${result._id} deleted`

    res.json(reply)


})

module.exports = {
    getAllNotes,
    createNote,
    updateNote,
    deleteNote
}