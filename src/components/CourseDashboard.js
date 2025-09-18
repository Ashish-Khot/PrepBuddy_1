
import React, { useEffect, useState } from "react";
import API from "../api";
import CourseCard from "./CourseCard";
import "./CourseDashboard.css";

function CourseDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/courses")
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load courses");
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="course-dashboard-bg">
        <div>Loading courses...</div>
      </div>
    );
  if (error)
    return (
      <div className="course-dashboard-bg">
        <div style={{ color: "red" }}>{error}</div>
      </div>
    );

  return (
    <div className="course-dashboard-bg">
      <div className="course-dashboard-container">
        {courses.length === 0 ? (
          <div className="no-courses">No courses found.</div>
        ) : (
          courses.map((course) => <CourseCard key={course._id} course={course} />)
        )}
      </div>
    </div>
  );
}

export default CourseDashboard;
