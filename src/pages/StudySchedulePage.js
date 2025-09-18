import React, { useState, useEffect } from 'react';
import StudyCalendar from '../components/StudyCalendar';
import ScheduleModal from '../components/ScheduleModal';
import DayView from '../components/DayView';
import API from '../api';
import './StudySchedulePage.css';

const StudySchedulePage = () => {
  const [events, setEvents] = useState([]); // Will be fetched from backend
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  // Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get('/study-schedule');
        setEvents(res.data);
      } catch (err) {
        setEvents([]);
      }
    };
    fetchEvents();
  }, []);

  const handleAddEvent = (date) => {
    setEditingEvent({ date });
    setModalOpen(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingEvent(null);
  };

  // Add or edit event
  const handleSaveEvent = async (event) => {
    try {
      if (event._id) {
        // Edit
        const res = await API.put(`/study-schedule/${event._id}`, event);
        setEvents(events.map(e => e._id === event._id ? res.data : e));
      } else {
        // Add
        const res = await API.post('/study-schedule', event);
        setEvents([...events, res.data]);
      }
    } catch (err) {
      // Optionally show error
    }
    handleModalClose();
  };

  // Delete event
  const handleDeleteEvent = async (eventId) => {
    try {
      await API.delete(`/study-schedule/${eventId}`);
      setEvents(events.filter(e => e._id !== eventId));
    } catch (err) {
      // Optionally show error
    }
    handleModalClose();
  };

  // Default to today if nothing selected
  const todayStr = new Date().toISOString().slice(0, 10);
  const activeDate = selectedDate || todayStr;
  const dayEvents = events.filter(e => e.date === activeDate);

  return (
    <div className="study-schedule-page two-col-layout">
      <div className="schedule-left">
        <h2 className="schedule-title">📅 Study Schedule</h2>
        <StudyCalendar
          events={events}
          onDayClick={setSelectedDate}
          onAddEvent={handleAddEvent}
        />
      </div>
      <div className="schedule-right">
        <DayView
          date={activeDate}
          events={dayEvents}
          onEditEvent={handleEditEvent}
          onAddEvent={handleAddEvent}
        />
      </div>
      {modalOpen && (
        <ScheduleModal
          event={editingEvent}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default StudySchedulePage;
