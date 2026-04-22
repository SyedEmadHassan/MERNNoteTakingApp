import React from 'react'
import { Link, useNavigate} from 'react-router-dom'
import { Trash2Icon, PenIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate } from '../lib/utils'
import axios from 'axios'

const NoteCard = ({note,setNotes}) => {
    const handleDelete = async (e,id) => {
        e.preventDefault();
        if(!window.confirm("Are you sure you want to delete this note?"))return;
        try {
            await axios.delete(`http://localhost:5000/api/notes/${id}`);
            toast.success("Note deleted successfully");
            setNotes((prev)=>prev.filter(note=>note._id!==id))
        } catch (error) {
            console.log(error);
            toast.error("Could not delete note");
        }
    }

  return (
    <Link to={`/note/${note._id}`} className='card bg-base-100 hover:shadow-lg shadow-black transition-all duration-200 
    border-t-4 border-solid border-primary m-4'>
        <div className='card-body'>
            <h3 className='card-title text-primary truncate'>{note.title}</h3>
            <p className='text-primary/70 line-clamp-3'>{note.content}</p>
            <div className='card-actions justify-between items-center mt-4'>
                <span className='text-sm text-primary/60'>
                    {formatDate(new Date(note.createdAt))}
                </span>
                <div className='flex items-center gap-1'>
                    <PenIcon className='size-4 text-primary m-2'/>
                    <button>
                        <Trash2Icon className='size-4 text-primary' onClick={(e)=>handleDelete(e,note._id)}/>
                    </button>

                </div>
            </div>
        </div>
    </Link>
  )
}

export default NoteCard