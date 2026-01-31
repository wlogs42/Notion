import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import ListCard from './Component/ListCard/ListCard'
import NotesCRUD from './Section/sectionCRUD'
import AddNotion from './Component/AddNotion/AddNotion'
import FormEdit from './Component/FormEdit/FormEdit'
import Header from './Component/Header/Header'
import ToDoList from './Component/ToDoList/ToDoList'
import AboutPage from './Component/AboutPage/AboutPage'

const App = () => {

  const [notions, setNotions] = useState([]);
  const [editingNotion, setEditingNotion] = useState(null);

  useEffect(() => {
    const StartGetInfo = async () =>{
      try{
        const response = await NotesCRUD.getAll()
        setNotions(response.data)
      }
      catch(error){
        console.log(error)
      }
    }
    StartGetInfo()

  }, [])

  const AddNotionFunk = (newNotion) => {
      setNotions([...notions, newNotion]);
    }

  const handleDelete = async (id) => {
    try {
      await NotesCRUD.delete(id);
      const updatedNotions = notions.filter((notion) => notion.id !== id);
      setNotions(updatedNotions);
    } catch (error) {
      console.log(error);
    }
  }

  const onEdit = (notion) => {
    setEditingNotion(notion);
  }

  const handleUpdate = async (id, updatedData) => {
    try {
      const response = await NotesCRUD.update(id, updatedData);
      const updatedNotions = notions.map((notion) =>
        notion.id === id ? response.data : notion
      );
      setNotions(updatedNotions);
    } catch (error) {
      console.log(error);
    }
  }

  return(
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/notions" />} />
        <Route path="/notions" element={
          <>
            <ListCard 
            notions={notions} 
            onDelete={handleDelete}
            onEdit={onEdit}
            onUpdate={handleUpdate}
            />
            <AddNotion onAdd={AddNotionFunk} />
            {editingNotion && (
              <div className="modal-overlay" onClick={() => setEditingNotion(null)}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                  <button className="close-button" onClick={() => setEditingNotion(null)}>✕</button>
                  <FormEdit notion={editingNotion} onSave={handleUpdate} onClose={() => setEditingNotion(null)} />
                </div>
              </div>
            )}
          </>
        } />
        <Route path="/todo" element={<ToDoList />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  )
}

export default App
