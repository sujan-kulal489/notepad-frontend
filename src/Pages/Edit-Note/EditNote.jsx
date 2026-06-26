import { useParams } from 'react-router-dom';
import './EditNote.css';
import { useEffect , useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function EditNote(){
    const navigate = useNavigate();
    const { id } = useParams();
    const [noteTitle , setNoteTitle] = useState('');
    const [noteDescription , setNoteDescription] =useState('');


    useEffect(() => {
        async function getNote(){
            try{
                const fetchResponse = await axios.post("http://localhost:3000/api/notes/getNoteById",{ id : id},{
                    withCredentials : true
                });
                setNoteTitle(fetchResponse.data.response.title);
                setNoteDescription(fetchResponse.data.response.explanation);
                console.log(fetchResponse.data.response);
            }catch(err){
                console.log(err);
            }
        }
        getNote();
    },[]);
    
    const handleUpdate = async () => {
        try{
            await axios.patch(`http://localhost:3000/api/notes/updateNote/${id}`,
                { title : noteTitle , explanation : noteDescription},
                {withCredentials : true});

            navigate("/dashboard");
        }catch(err){
            console.log(err);
            alert("An server error occured... Try Again Later")
        }
    }
    
    

    return(
        <>
            <div className="edit-mainContainer">
                <div className="edit-container">
                    <input type="text" className="edit-text" value={noteTitle} onChange={(e) => { setNoteTitle(e.target.value)}}/>
                    <textarea className="edit-description" value={noteDescription} onChange={(e) => { setNoteDescription(e.target.value)}}></textarea> 
                    <button className="edit-button" onClick={handleUpdate}>Update</button>
                </div>               
            </div>        
        </>
    );
}