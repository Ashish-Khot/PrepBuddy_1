import React from "react";
import "./Stats.css";


function Stats({ user }) {
  // You can fetch more stats from backend if needed
  return (
    <section className="stats-section">
      <h2 className="welcome">Welcome back, {user?.name || 'User'}! <span className="wave">👋</span></h2>
      <p className="subtitle">Continue your learning journey and track your progress.</p>
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon book">📚</div>
          <div>
            <div className="stat-label">Total Courses</div>
            <div className="stat-value">{user?.enrolledCourses?.length ?? 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed">🟢</div>
          <div>
            <div className="stat-label">Completed</div>
            <div className="stat-value">{user?.progress?.reduce((acc, p) => acc + (p.completedLessons?.length || 0), 0) ?? 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon clock">⏰</div>
          <div>
            <div className="stat-label">Hours Studied</div>
            <div className="stat-value">{user?.hoursStudied ?? 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon assignment">📄</div>
          <div>
            <div className="stat-label">Assignments</div>
            <div className="stat-value">{user?.assignmentsCompleted ?? 0}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
