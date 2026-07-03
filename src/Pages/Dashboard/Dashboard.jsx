import { useEffect , useState } from 'react';
import './Dashboard.css'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';



export function Dashboard() {
    const navigate=useNavigate();


    const [notes , setNotes] = useState([]);

    useEffect(() => {
      async function loadAll(){
        try{
          await axios.get("http://localhost:3000/api/auth/checkCookie",{
            withCredentials : true
          });

          const response=await axios.get("http://localhost:3000/api/notes/getNotes",{
            withCredentials : true
          });
    
          setNotes(response.data.userNotes);   
        }catch(err){
          toast.error("Unauthorized");
          navigate("/");
        }
      }
      loadAll();
    },[navigate]);



  

    



    async function handleDelete(e, id ){
      e.stopPropagation();
      try{
        await axios.delete(`http://localhost:3000/api/notes/deleteNote/${id}`,{
          withCredentials : true
        });

        setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));

        toast.success("Note Deleted successfully");
      }catch(err){
        toast.error(err.response?.data?.message ||"Something went wrong ..Try again");
        console.log(err);
      }
    }


  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>My Notes</h1>
        <button className="add-btn" onClick={() => navigate("/createnote")}>+ New Note</button>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search notes..."
          className="search-input"
        />
      </div>

      <div className="notes-grid" >
        {notes.map((note) => (
          <div className="note-card" key={note._id} onClick={() =>  navigate(`/editNote/${note._id}`)}>
            <h3>{note.title}</h3>
            <p>Click to view full note...</p>
            <button className='delete-btn' onClick={(e) => handleDelete(e , note._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

