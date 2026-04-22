import express from "express"

const router = express.Router();

import {createNote, deleteNote, updateNote, getAllNotes, getNoteById} from '../controllers/notesController.js'

router.get("/",getAllNotes)
router.put("/:id",updateNote)
router.get("/:id",getNoteById)
router.delete("/:id",deleteNote)
router.post("/",createNote)

export default router