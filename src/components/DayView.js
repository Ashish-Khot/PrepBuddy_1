import React from 'react';
import './DayView.css';

const DayView = ({ date, events, onEditEvent, onAddEvent }) => {
  return (
    <div className="day-view">
      <div className="day-view-header">
        <span className="day-view-date">{date}</span>
        <button className="add-btn" onClick={() => onAddEvent(date)}>+ Add Event</button>
      </div>
      <div className="day-events-list">
        {events.length === 0 ? (
          <div className="no-events">No events for this day.</div>
        ) : (
          events.map(event => (
            <div className={`day-event-card priority-${event.priority.toLowerCase()}`} key={event._id}>
              <div className="event-title-row">
                {event.priority === 'High' && <span className="event-priority-icon" title="High priority">🔥</span>}
                {event.priority === 'Medium' && <span className="event-priority-icon" title="Medium priority">⭐</span>}
                {event.priority === 'Low' && <span className="event-priority-icon" title="Low priority">🟢</span>}
                <span className="event-title">{event.title}</span>
              </div>
              <div className="event-time">{event.time} ({event.duration} min)</div>
              <div className="event-category">{event.category}</div>
              <div className="event-desc">{event.description}</div>
              <button className="edit-btn" onClick={() => onEditEvent(event)}>Edit</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DayView;
