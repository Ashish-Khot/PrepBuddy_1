import React, { useEffect, useState } from "react";
import API from "../api";
import "./Stats.css";


function Stats({ user }) {
  const [stats, setStats] = useState({
    coursesInProgress: 0,
    coursesCompleted: 0,
    testsAttempted: 0,
    scheduleCount: 0,
    achievements: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/users/me/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <section className="stats-section">
      <h2 className="welcome">Welcome back, {user?.name || 'User'}! <span className="wave">👋</span></h2>
      <p className="subtitle">Continue your learning journey and track your progress.</p>
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon book">📚</div>
          <div>
            <div className="stat-label">Courses In Progress</div>
            <div className="stat-value">{stats.coursesInProgress}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div>
            <div className="stat-label">Courses Completed</div>
            <div className="stat-value">{stats.coursesCompleted}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon quiz">📝</div>
          <div>
            <div className="stat-label">Tests Attempted</div>
            <div className="stat-value">{stats.testsAttempted}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon calendar">📅</div>
          <div>
            <div className="stat-label">Study Events</div>
            <div className="stat-value">{stats.scheduleCount}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon trophy">🏆</div>
          <div>
            <div className="stat-label">Achievements</div>
            <div className="stat-value">{stats.achievements}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
