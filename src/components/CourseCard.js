
import React from "react";
import { useNavigate } from "react-router-dom";
import ModuleAccordion from "./ModuleAccordion";
import "./CourseCard.css";

function CourseCard({ course }) {
  const navigate = useNavigate();
  // Count total lessons
  const totalLessons = course.modules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0);
  // Use first lesson's video thumbnail if available
  const firstVideo = course.modules.flatMap(m => m.lessons).find(l => l.type === "video" && l.videoUrl && l.videoUrl.includes("v="));
  let ytThumb = null;
  if (firstVideo && firstVideo.videoUrl && firstVideo.videoUrl.includes("youtube.com") && firstVideo.videoUrl.includes("v=")) {
    const videoId = firstVideo.videoUrl.split("v=")[1]?.split("&")[0];
    if (videoId) ytThumb = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  }

  return (
    <div className="course-card enhanced-card">
      <div className="course-card-left">
        <div className="course-icon" style={{ fontSize: "2.5rem" }}>{course.icon || "📚"}</div>
        {ytThumb && (
          <img src={ytThumb} alt="Course Thumbnail" className="course-thumb" style={{ width: 120, borderRadius: 10, marginTop: 8 }} />
        )}
      </div>
      <div className="course-info">
        <div className="course-header">
          <span className="course-name">{course.name}</span>
          <span className="course-code" style={{ background: course.color || '#2563eb' }}>{course.code}</span>
        </div>
        <div className="course-instructor">👨‍🏫 {course.instructor}</div>
        <div className="course-desc">{course.description}</div>
        <div className="course-progress">
          <span>🎬 {totalLessons} Lessons</span>
          <span>⏱️ {course.duration || "-"}</span>
          <span>⭐ {course.rating || "4.5"}</span>
        </div>
        <button
          className="continue-btn view-course-btn"
          onClick={() => navigate(`/course/${course._id}`)}
        >
          View Course
        </button>
      </div>
    </div>
  );
}

export default CourseCard;
