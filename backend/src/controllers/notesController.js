import Note from "../models/Note.js";

export const getAllNotes = async(req,res)=>{
    try{
        const notes = await Note.find()
        res.status(200).json(notes)
    }catch(error){
        console.error("error in getAllNotes controller");
        res.status(500).json({message:"Internal server error"});
    }
}

export const getNoteById = async(req,res)=>{
    try{
        const {id} = req.params
        const note = await Note.findById(id);
        if(!note) return res.status(404).json({message:"Note not found"})
        else return res.status(200).json(note)
    }catch(error){
        res.status(500).json({message:"Internal server error"})
    }
}

export const updateNote = async(req,res) =>{
    try {
        const {title,content} = req.body
        const {id} = req.params
        const updated = await Note.findByIdAndUpdate(id,{title,content},{new:true})
        if(!updated) return res.status(404).json({message:"Note not found"})
        else res.status(200).json({message:"Post updated successfully"})
    } catch (error) {
        res.status(500).json({message:error});
    }
}

export const deleteNote=async(req,res)=>{
    try {
        const deleted = await Note.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(404).json({message:"Note not found"})
        else res.status(200).json({message:"Post deleted successfully"})
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

export const createNote=async(req,res)=>{
    try {
        const {title, content} = req.body
        const newNote = new Note({title:title,content:content})
        await newNote.save()
        res.status(201).json({message:"Post created succesfully"});
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}