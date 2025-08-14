import React, { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "./CourseCard";
import "./Courses.css";

function Courses({ onContinue }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    axios.get("/api/courses")
      .then(res => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to load courses");
        setLoading(false);
      });
  }, []);

  return (
    <section className="courses-section">
      <div className="section-title">Your Courses <span className="view-all">View All</span></div>
      {loading && <div>Loading courses...</div>}
      {error && <div style={{color: 'red'}}>{error}</div>}
      <div className="courses-list">
        {courses.map((course, idx) => (
          <CourseCard
            key={course._id || idx}
            icon={course.icon || "📘"}
            code={course.code}
            name={course.name}
            lessons={course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0}
            totalLessons={course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0}
            percent={course.progress || 0}
            color={course.color || "#2563eb"}
            btnColor={course.btnColor || "#e0e7ff"}
            onContinue={onContinue}
          />
        ))}
      </div>
    </section>
  );
}

export default Courses;
