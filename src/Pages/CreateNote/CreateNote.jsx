import './CreateNote.css';
import { useNavigate } from 'react-router-dom';

export function CreateNote(){
    const navigate= useNavigate();


    return(
        <div className="create-note-container">
            <form className="create-note">
                <button type="button" className="back-button" onClick={() => navigate(-1) }>Back</button>
                <h1 className="title-heading">Tile</h1>
                <input type="text" placeholder="Enter the title" className="title-name" required/>
                <br></br>
                <h3>Description</h3>
                <textarea placeholder="Enter description" className="description"></textarea>
                <input type="submit" className="submitButton" value="Save" />
            </form>
        </div>
    );
}