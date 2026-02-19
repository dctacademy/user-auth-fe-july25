import './NotesList.css';
import { useEffect } from 'react'; 
import { useSelector, useDispatch} from 'react-redux';
import { fetchNotes, deleteNote } from '../slices/noteSlice';
import NotesForm from '../components/NotesForm';

const NotesList = () => {
  const dispatch = useDispatch(); 
  // Placeholder notes data
  const notes = useSelector((state) => {
    return state.notes.data; 
  });


  useEffect(() => {
    dispatch(fetchNotes()); 
  },[])

  const handleDelete = (noteId) => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (confirmed) {
      dispatch(deleteNote(noteId));
    }
  };

  return (
    <div className="notes-list-container">
      <h1>My Notes</h1>
      
      <div className="notes-layout">
        <div className="notes-section">
          {notes.length === 0 ? (
            <div className="empty-state">
              <p className="empty-message">You don't have any notes yet.</p>
              <p className="empty-submessage">Start capturing your thoughts and ideas!</p>
              <p className="empty-hint">Use the form on the right to add your first note →</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map((note) => (
                <div key={note._id} className="note-card">
                  <button 
                    className="delete-btn" 
                    onClick={() => handleDelete(note._id)}
                    aria-label="Delete note"
                  >
                    ×
                  </button>
                  <h3 className="note-title">{note.title}</h3>
                  <p className="note-description">{note.body}</p>
                </div>
              ))}   
            </div>
          )}
        </div>

        <div className="form-section">
          <NotesForm />
        </div>
      </div>
    </div>
  );
};

export default NotesList;
