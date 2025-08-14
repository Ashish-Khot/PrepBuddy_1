import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./LecturePage.css";

function LecturePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  return (
    <div className="lecture-bg">
      <div className="lecture-container">
        <div className="lecture-header">
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
          <div className="lecture-title">Lecture {id}: Video Title</div>
        </div>
        <div className="lecture-main">
          <div className="video-section">
            <video controls poster="https://images.unsplash.com/photo-1519389950473-47ba0277781c" className="lecture-video">
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="video-actions">
              <button className="download-btn">Download Notes</button>
              <button className="next-btn" onClick={() => navigate(`/course/lecture/${parseInt(id)+1}`)}>Next Lecture →</button>
            </div>
          </div>
          <div className="notes-section">
            <h3>Lecture Notes</h3>
            <div className="notes-content">
              <ul>
                <li>Key point 1 about this lecture</li>
                <li>Key point 2 about this lecture</li>
                <li>Key point 3 about this lecture</li>
              </ul>
            </div>
            <div className="comments-section">
              <h4>Discussion</h4>
              <div className="comment-box">
                <input type="text" placeholder="Add a comment..." />
                <button>Post</button>
              </div>
              <div className="comments-list">
                <div className="comment-item">
                  <span className="comment-user">Student1:</span> Great explanation!
                </div>
                <div className="comment-item">
                  <span className="comment-user">Student2:</span> Can you share more resources?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LecturePage;
