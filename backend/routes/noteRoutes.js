const express = require('express');
const router = express.Router();
const { getAllNotes, createNote, updateNote, deleteNote } = require('../controller/noteController');
const verifyJWT = require('../middleware/verifyJWT');

router.use(verifyJWT)

router.route('/')
    .get(getAllNotes)
    .post(createNote)
    .patch(updateNote)
    .delete(deleteNote)

module.exports = router;