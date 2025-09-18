import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api';

function CoursePage({ courseId }) {
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [notFound, setNotFound] = useState(false);
  useEffect(() => {
    setNotFound(false);
    API.get(`/courses/${courseId}`)
      .then(res => setCourse(res.data))
      .catch(err => {
        if (err.response && err.response.status === 404) setNotFound(true);
        setCourse(null);
      });
  }, [courseId]);

  const updateProgress = async (lessonId) => {
    try {
      await API.post(`/courses/${courseId}/progress`, { lessonId });
    } catch (err) {
      console.error('Failed to update progress:', err);
    }
  };

  if (notFound) return <div className="loading" style={{color:'red', fontSize:'1.3rem', textAlign:'center', marginTop:'60px'}}>Course not found.</div>;
  if (!course) return <div className="loading" style={{fontSize:'1.2rem', textAlign:'center', marginTop:'60px'}}>Loading course details...</div>;

  const allLessons = course.modules.flatMap(m => m.lessons);
  const firstVideo = allLessons.find(l => l.type === 'video' && l.videoUrl);

  return (
    <div className="course-page" style={{display:'flex', gap:40, maxWidth:1300, margin:'0 auto', padding:'40px 0'}}>
      {/* Sidebar Navigation */}
      <aside style={{minWidth:260, background:'#f7f8fa', borderRadius:18, boxShadow:'0 2px 16px #2563eb11', padding:'32px 18px', height:'fit-content', position:'sticky', top:32}}>
        <div style={{fontWeight:700, fontSize:'1.2rem', color:'#2563eb', marginBottom:18, display:'flex', alignItems:'center', gap:10}}>
          <span style={{fontSize:'2rem'}}>{course.icon || '📚'}</span> {course.name}
        </div>
        <div style={{marginBottom:18, color:'#1a2340'}}>{course.description}</div>
        <div style={{marginBottom:18}}><b>Instructor:</b> {course.instructor}</div>
        <div style={{marginBottom:18}}><b>Lessons:</b> {allLessons.length}</div>
        <div style={{marginBottom:18}}><b>Duration:</b> {course.duration || '-'}</div>
        <div style={{marginBottom:18}}><b>Rating:</b> ⭐ {course.rating || '4.5'}</div>
        <div style={{marginBottom:18}}><b>Level:</b> Intermediate</div>
        <div style={{marginBottom:18}}><b>Certificate:</b> ✔</div>
        <div style={{marginTop:32}}>
          <h4 style={{marginBottom:10}}>Resources</h4>
          <ul style={{paddingLeft:18, margin:0}}>
            {course.resources.map((r, i) => (
              <li key={i} style={{marginBottom:6}}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" style={{color:'#2563eb', textDecoration:'underline', fontWeight:500}}>
                  {r.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div style={{marginTop:32}}>
          <h4 style={{marginBottom:10}}>Achievements</h4>
          <ul style={{paddingLeft:18, margin:0}}>
            {course.gameLevels.map((g, i) => (
              <li key={i} style={{marginBottom:6, color:g.unlocked?'#34c759':'#aaa', fontWeight:g.unlocked?600:400}}>
                {g.task}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{flex:1, display:'flex', flexDirection:'column', gap:32}}>
        {/* Hero Section with Video */}
        <section style={{background:'linear-gradient(120deg, #2563eb 60%, #1cb5e0 100%)', borderRadius:18, boxShadow:'0 4px 24px #2563eb22', color:'#fff', padding:'36px 40px', display:'flex', alignItems:'center', gap:40}}>
          <div style={{flex:'0 0 340px', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center'}}>
            <div style={{width:320, height:180, background:'#fff', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:12, position:'relative', overflow:'hidden', boxShadow:'0 2px 12px #2563eb22'}}>
              {firstVideo ? (
                <img src={`https://img.youtube.com/vi/${firstVideo.videoUrl.split('v=')[1]?.split('&')[0]}/hqdefault.jpg`} alt="Course Video Thumbnail" style={{width:'100%', height:'100%', objectFit:'cover'}} />
              ) : (
                <span style={{color:'#2563eb', fontSize:'2.5rem'}}>🎬</span>
              )}
              {firstVideo && (
                <button
                  style={{position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', background:'#fff', color:'#2563eb', border:'none', borderRadius:'50%', width:64, height:64, fontSize:'2.2rem', boxShadow:'0 2px 8px #2563eb22', cursor:'pointer'}}
                  onClick={() => setSelectedLesson(firstVideo)}
                >▶</button>
              )}
            </div>
            {firstVideo && <div style={{fontWeight:600, fontSize:'1.1rem', color:'#2563eb', background:'#fff', borderRadius:8, padding:'4px 12px', marginTop:8}}>{firstVideo.title}</div>}
          </div>
          <div style={{flex:1}}>
            <h1 style={{fontSize:'2.2rem', fontWeight:800, margin:'0 0 10px 0', letterSpacing:'-1px'}}>{course.name}</h1>
            <div style={{fontSize:'1.1rem', marginBottom:10}}>{course.description}</div>
            <div style={{display:'flex', gap:24, marginTop:18, fontSize:'1.08rem'}}>
              <div><b>{allLessons.length}</b> Lessons</div>
              <div><b>{course.duration}</b> Duration</div>
              <div><b>⭐</b> {course.rating || '4.5'}</div>
              <div><b>👨‍🏫</b> {course.instructor}</div>
            </div>
          </div>
        </section>

        {/* Lessons List */}
        <section style={{background:'#fff', borderRadius:18, boxShadow:'0 2px 12px #2563eb11', padding:'32px 40px'}}>
          <h2 style={{fontWeight:700, fontSize:'1.3rem', color:'#2563eb', marginBottom:24}}>Course Content</h2>
          <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:18}}>
            {allLessons.map((lesson, idx) => (
              <li
                key={idx}
                style={{display:'flex', alignItems:'center', gap:18, background:'#f7f8fa', borderRadius:10, padding:'16px 22px', boxShadow:'0 1px 4px #2563eb08', cursor:'pointer', border:selectedLesson===lesson?'2px solid #2563eb':'2px solid transparent', transition:'border 0.18s'}}
                onClick={() => setSelectedLesson(lesson)}
              >
                <span style={{width:36, height:36, borderRadius:'50%', background:lesson.type==='video'?'#34c759':lesson.type==='quiz'?'#f7b731':'#2563eb', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem'}}>
                  {lesson.type==='video'?'🎬':lesson.type==='quiz'?'📝':'🔬'}
                </span>
                <span style={{flex:1, fontWeight:500, fontSize:'1.08rem'}}>{lesson.title}</span>
                <span style={{color:'#7b7f8a', fontSize:'0.98rem'}}>{lesson.duration}</span>
                {lesson.type === "video" && (
                  <button
                    style={{background:'linear-gradient(90deg, #2563eb 60%, #1cb5e0 100%)', color:'#fff', border:'none', borderRadius:8, padding:'7px 18px', fontWeight:600, cursor:'pointer', transition:'background 0.18s'}}
                    onClick={e => { e.stopPropagation(); setSelectedLesson(lesson); }}
                  >
                    Watch
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Video Player Modal */}
        {selectedLesson && selectedLesson.type === "video" && (
          <div style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.55)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', animation:'fadeIn 0.2s'}} onClick={() => setSelectedLesson(null)}>
            <div style={{background:'#fff', borderRadius:18, boxShadow:'0 4px 24px #2563eb33', padding:36, display:'flex', flexDirection:'column', alignItems:'center', minWidth:400, maxWidth:700}} onClick={e => e.stopPropagation()}>
              <iframe
                width="560"
                height="315"
                src={selectedLesson.videoUrl.replace("watch?v=", "embed/")}
                title={selectedLesson.title}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                style={{borderRadius:12, boxShadow:'0 2px 12px #2563eb22'}}
                onLoad={() => updateProgress(selectedLesson._id)}
              ></iframe>
              <div style={{marginTop:18, textAlign:'center'}}>
                <h3 style={{fontWeight:700, fontSize:'1.2rem', color:'#2563eb'}}>{selectedLesson.title}</h3>
                <p style={{color:'#1a2340'}}>{selectedLesson.description}</p>
                <button style={{marginTop:10, background:'#2563eb', color:'#fff', border:'none', borderRadius:8, padding:'8px 24px', fontWeight:600, fontSize:'1.05rem', cursor:'pointer'}} onClick={() => setSelectedLesson(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default CoursePage;
