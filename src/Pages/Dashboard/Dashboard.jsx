import './Dashboard.css'
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
    const navigate=useNavigate();

  const notes = [
    { id: 1, title: "React Notes" },
    { id: 2, title: "JavaScript Notes" },
    { id: 3, title: "CSS Notes" },
    { id: 4, title: "Node.js Notes" },
    { id: 5, title: "MongoDB Notes" },
  ];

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

      <div className="notes-grid">
        {notes.map((note) => (
          <div className="note-card" key={note.id}>
            <h3>{note.title}</h3>
            <p>Click to view full note...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

