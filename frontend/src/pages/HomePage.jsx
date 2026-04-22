import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Navbar } from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import axios from 'axios'



export const HomePage = () => {
  const [notes, setNotes] = useState([]);
  const [loading,setLoading] = useState(false);

  const fetchNotes = async () =>{
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/notes");
      setNotes(res.data);
    } catch (error) {
      toast.error("Could not fetch data");
    } finally {
      setLoading(false);
    }

  } 

  useEffect(()=>{
    fetchNotes();
  },[]);

  return (
    <div>
      <Navbar/>
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className='text-center text-primary py-10'>Loading...</div>}
        {!loading && notes.length > 0 && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
            {notes.map(note => (
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
        {!loading && notes.length === 0 && (
          <div className='text-center text-primary/50 py-10'>
            No notes yet. Create one to get started!
          </div>
        )}
      </div>
    </div>
  )
}
