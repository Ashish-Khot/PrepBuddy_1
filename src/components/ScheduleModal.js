import React, { useState, useEffect } from 'react';
import './ScheduleModal.css';

const defaultEvent = {
  title: '',
  description: '',
  date: '',
  time: '',
  duration: 60,
  category: '',
  priority: 'Medium',
};

const ScheduleModal = ({ event, onSave, onDelete, onClose }) => {
  const [form, setForm] = useState(defaultEvent);

  useEffect(() => {
    setForm(event ? { ...defaultEvent, ...event } : defaultEvent);
  }, [event]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{event && event._id ? 'Edit Event' : 'Add Event'}</h3>
        <form onSubmit={handleSubmit} className="modal-form">
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
          <input name="time" type="time" value={form.time} onChange={handleChange} required />
          <input name="duration" type="number" value={form.duration} onChange={handleChange} min="1" placeholder="Duration (min)" required />
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            <option value="Revision">Revision</option>
            <option value="Test">Test</option>
            <option value="Lecture">Lecture</option>
            <option value="Assignment">Assignment</option>
          </select>
          <select name="priority" value={form.priority} onChange={handleChange} required>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <div className="modal-actions">
            <button type="submit" className="save-btn">Save</button>
            {event && event._id && <button type="button" className="delete-btn" onClick={() => onDelete(event._id)}>Delete</button>}
            <button type="button" className="close-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleModal;
