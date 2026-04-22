import React from 'react'
import { Link } from 'react-router-dom'
import { PlusIcon } from 'lucide-react'
export const Navbar = () => {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className='mx-auto max-w-6xl px-4 py-4'>
        <div className='flex items-center justify-between'>
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tighter">NotePad</h1>
        <div className="flex items-center">
          <Link to={"/create"} className='btn btn-primary rounded-4xl'>
          <PlusIcon className='size-4'/>
          <span>
            
            New Note
          </span>
          </Link>
        </div>
        </div>


      </div>
    </header>
  )
}
