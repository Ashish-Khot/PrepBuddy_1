import React from 'react';
import './LessonTable.css';

const LessonTable = ({ lessons }) => (
  <table className="lesson-table">
    <thead>
      <tr>
        <th>Status</th>
        <th>Problem</th>
        <th>Resource</th>
        <th>Note</th>
        <th>Revision</th>
      </tr>
    </thead>
    <tbody>
      {lessons.map((lesson, idx) => (
        <tr key={idx}>
          <td><input type="checkbox" checked={lesson.completed} readOnly /></td>
          <td>{lesson.title}</td>
          <td>
            {lesson.videoUrl && (
              <a href={lesson.videoUrl} target="_blank" rel="noopener noreferrer">
                <img src="/youtube-icon.png" alt="YouTube" style={{ width: 24 }} />
              </a>
            )}
          </td>
          <td>{lesson.note || '+'}</td>
          <td>
            <span className={lesson.revision ? 'star active' : 'star'}>★</span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default LessonTable;
