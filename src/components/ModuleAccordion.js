import React, { useState } from 'react';
import LessonTable from './LessonTable';
import './ModuleAccordion.css';

const ModuleAccordion = ({ module }) => {
  const completed = module.lessons.filter(l => l.completed).length;
  const total = module.lessons.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;
  const [open, setOpen] = useState(false);

  return (
    <div className="module-accordion">
      <div className="module-header" onClick={() => setOpen(!open)}>
        <h3>{module.name}</h3>
        <div className="progress-bar">
          <div style={{ width: `${progress}%` }} className="progress-fill"></div>
        </div>
        <span className="progress-text">{completed} / {total}</span>
        <span className="expand-icon">{open ? '▼' : '▶'}</span>
      </div>
      {open && <LessonTable lessons={module.lessons} />}
    </div>
  );
};

export default ModuleAccordion;
