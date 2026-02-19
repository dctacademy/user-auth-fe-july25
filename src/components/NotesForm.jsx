import { useState } from 'react';
import './NotesForm.css';
import { addNote } from '../slices/noteSlice';
import { useDispatch } from 'react-redux';

const NotesForm = () => {
    const dispatch = useDispatch(); 
  const [formData, setFormData] = useState({
    title: '',
    body: ''
  });

  const [errors, setErrors] = useState({
    title: '',
    body: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.body.trim()) {
      newErrors.body = 'Body is required';
    } else if (formData.body.length < 10) {
      newErrors.body = 'Body must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log('Form Data:', formData);
      dispatch(addNote({formData: formData })); 
    }
  };

  return (
    <div className="notes-form-container">
      <form onSubmit={handleSubmit} className="notes-form">
        <h2>Create Note</h2>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
            placeholder="Enter note title"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            name="body"
            value={formData.body}
            onChange={handleChange}
            className={errors.body ? 'error' : ''}
            placeholder="Enter note content"
            rows="6"
          />
          {errors.body && <span className="error-message">{errors.body}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Create Note
        </button>
      </form>
    </div>
  );
};

export default NotesForm;
