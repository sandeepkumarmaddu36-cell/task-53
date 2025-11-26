import React from 'react';
import './ProgressTracker.css';

const ProgressTracker = ({ data }) => {
  const subjects = Object.entries(data || {});
  
  const overallProgress = subjects.length > 0 
    ? subjects.reduce((acc, [_, info]) => acc + info.progress, 0) / subjects.length 
    : 0;

  const getGradeColor = (grade) => {
    switch(grade) {
      case 'A+': case 'A': return '#2ecc71';
      case 'A-': return '#27ae60';
      case 'B+': return '#3498db';
      case 'B': return '#2980b9';
      case 'B-': return '#1f618d';
      case 'C+': return '#f39c12';
      case 'C': return '#e67e22';
      case 'C-': return '#d35400';
      default: return '#e74c3c';
    }
  };

  return (
    <div className="progress-tracker">
      <div className="progress-header">
        <h3>Academic Progress</h3>
        <div className="overall-progress">
          <div className="overall-circle">
            <div className="circle-bg">
              <div 
                className="circle-progress"
                style={{ 
                  background: `conic-gradient(#667eea ${overallProgress * 3.6}deg, #f0f0f0 0deg)` 
                }}
              ></div>
              <div className="circle-text">
                {Math.round(overallProgress)}%
              </div>
            </div>
          </div>
          <span>Overall Progress</span>
          <span className="subjects-count">{subjects.length} Subjects</span>
        </div>
      </div>

      <div className="subjects-progress">
        {subjects.map(([subject, info]) => (
          <div key={subject} className="subject-progress">
            <div className="subject-header">
              <span className="subject-name">{subject}</span>
              <span 
                className="subject-grade"
                style={{ color: getGradeColor(info.grade) }}
              >
                {info.grade}
              </span>
            </div>
            
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill"
                style={{ 
                  width: `${info.progress}%`,
                  background: getGradeColor(info.grade)
                }}
              ></div>
            </div>
            
            <div className="progress-details">
              <span className="progress-percent">{info.progress}%</span>
              <span className="progress-count">
                {info.completed}/{info.assignments}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressTracker;