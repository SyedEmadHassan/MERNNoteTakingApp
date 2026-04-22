import React from 'react'
import {Routes,Route} from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { NoteDetailPage } from './pages/NoteDetailPage'
import { CreatePage } from './pages/CreatePage'
import { Navbar } from './components/Navbar'
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/create" element={<CreatePage/>}/>
      <Route path="/note/:id" element={<NoteDetailPage />}/>
    </Routes>
  )
}
export default App