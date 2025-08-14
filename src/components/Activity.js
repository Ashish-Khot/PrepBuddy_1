import React from "react";
import "./Activity.css";

const activities = [
  { course: "DBMS", desc: "Completed \"SQL Joins\" lesson", time: "2 hours ago" },
  { course: "CN", desc: "Started \"TCP/IP Protocol\" module", time: "5 hours ago" },
  { course: "OS", desc: "Submitted assignment on Process Scheduling", time: "1 day ago" },
  { course: "ENG", desc: "Practiced Grammar exercises", time: "2 days ago" }
];

function Activity() {
  return (
    <section className="activity-section">
      <div className="section-title">Recent Activity</div>
      <ul className="activity-list">
        {activities.map((a, idx) => (
          <li key={idx} className="activity-item">
            <span className="activity-dot" />
            <div className="activity-content">
              <span className="activity-course">{a.course}</span>
              <span className="activity-desc">{a.desc}</span>
              <span className="activity-time">{a.time}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="view-all-activities">View All Activities</div>
    </section>
  );
}

export default Activity;
