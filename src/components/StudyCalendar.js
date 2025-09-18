import React, { useState } from 'react';
import './StudyCalendar.css';

const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate();
};

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const StudyCalendar = ({ events, onDayClick, onAddEvent }) => {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);

  // Map events by date for quick lookup
  const eventMap = events.reduce((acc, event) => {
    acc[event.date] = acc[event.date] ? [...acc[event.date], event] : [event];
    return acc;
  }, {});

  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };
  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header calendar-header-nav">
        <button className="month-nav-btn" onClick={handlePrevMonth}>&lt;</button>
        <span>{monthNames[viewMonth]} {viewYear}</span>
        <button className="month-nav-btn" onClick={handleNextMonth}>&gt;</button>
      </div>
      <div className="calendar-grid">
        {[...Array(daysInMonth)].map((_, i) => {
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
          const isToday = dateStr === todayStr;
          const hasHighPriority = eventMap[dateStr]?.some(ev => ev.priority === 'High');
          return (
            <div
              key={i}
              className={`calendar-day${eventMap[dateStr] ? ' has-event' : ''}${isToday ? ' today' : ''}`}
              onClick={() => onDayClick(dateStr)}
              title={eventMap[dateStr] ? `${eventMap[dateStr].length} event(s)` : ''}
            >
              <span className="day-number">{i + 1}</span>
              {eventMap[dateStr] && <span className="event-dot" />}
              {hasHighPriority && <span className="event-important" title="High priority event">⭐</span>}
              <button className="add-btn" onClick={e => { e.stopPropagation(); onAddEvent(dateStr); }}>+</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudyCalendar;
