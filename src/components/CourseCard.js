import React from "react";
import "./CourseCard.css";

function CourseCard({ icon, code, name, lessons, totalLessons, percent, color, btnColor, onContinue }) {
  return (
    <div className="course-card">
      <div className="course-icon" style={{ background: btnColor }}>
        <span>{icon}</span>
      </div>
      <div className="course-info">
        <div className="course-header">
          <span className="course-name">{name}</span>
          <span className="course-code" style={{ background: color }}>{code}</span>
        </div>
        <div className="course-progress">
          <span>{lessons}/{totalLessons} lessons</span>
          <span>{percent}% complete</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar" style={{ width: percent + '%', background: color }}></div>
        </div>
        <button className="continue-btn" style={{ background: btnColor, color: color }} onClick={onContinue}>
          ▶ Continue Learning
        </button>
      </div>
    </div>
  );
}

export default CourseCard;
