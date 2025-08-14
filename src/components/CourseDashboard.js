import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CourseDashboard.css";

function CourseDashboard() {
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    // For demo, fetch the first course (CN). In real app, use params or context
    axios.get("/api/courses")
      .then(res => {
        const cn = res.data.find(c => c.code === "CN") || res.data[0];
        if (cn) {
          setCourse(cn);
        } else {
          setError("Course not found");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load course");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="course-dashboard-bg"><div>Loading course...</div></div>;
  if (error) return <div className="course-dashboard-bg"><div style={{color:'red'}}>{error}</div></div>;

  const totalLessons = course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;
  const completedLessons = 0; // TODO: fetch user progress
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="course-dashboard-bg">
      <div className="course-dashboard-container">
        <div className="course-header">
          <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
          <div className="course-title">{course.name}</div>
          <div className="progress-bar-bg">
            <div className="progress-bar" style={{ width: percent + "%" }}></div>
          </div>
        </div>
        <div className="course-main">
          <aside className="course-sidebar">
            <div className="sidebar-title">Modules</div>
            <ul className="module-list">
              {course.modules?.map((m, idx) => (
                <li key={idx} className={""}>
                  <button onClick={() => navigate(`/course/lecture/${idx+1}`)}>{m.title}</button>
                </li>
              ))}
            </ul>
          </aside>
          <section className="course-content">
            <div className="welcome-block">
              <h2>Welcome to {course.name}</h2>
              <p>{course.description || "Select a module from the sidebar to start learning. Your progress will be tracked here."}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CourseDashboard;
