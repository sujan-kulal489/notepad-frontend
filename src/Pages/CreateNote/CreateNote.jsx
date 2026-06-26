import { useState } from 'react';
import './CreateNote.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


export function CreateNote(){
    const navigate= useNavigate();

    const [title , setTitle] = useState('');
    const [explanation , setExplanation] = useState('');
    
    async function saveNote(e){
        e.preventDefault();


        try{
            const response = await axios.post("http://localhost:3000/api/notes/putNotes" , {
                title : title,
                explanation : explanation
            },
            {
                withCredentials : true                
            });

            console.log(response.data);
            setTitle('');
            setExplanation('');

            navigate("/dashboard")
        }catch(err){
            console.log(err);
            const message = err.response?.data?.message || "Something went wrong";
            alert(message);
        }
    }


    return(
        <div className="create-note-container">
            <form className="create-note" onSubmit={saveNote}>
                <button type="button" className="back-button" onClick={() => navigate(-1) }>Back</button>
                <h1 className="title-heading">Tile</h1>
                <input type="text" placeholder="Enter the title" className="title-name" required onChange={(e)=> setTitle(e.target.value)} value={title}/>
                <br></br>
                <h3>Description</h3>
                <textarea placeholder="Enter description" className="description" onChange={(e) => setExplanation(e.target.value)} value={explanation}></textarea>
                <input type="submit" className="submitButton" value="Save" />
            </form>
        </div>
    );
}