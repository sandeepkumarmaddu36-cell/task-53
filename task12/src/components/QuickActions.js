import React from 'react';
import './QuickActions.css';

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: 'Submit Assignment',
      icon: '📝',
      description: 'Upload your completed work',
      color: '#667eea',
      link: '#'
    },
    {
      id: 2,
      title: 'View Grades',
      icon: '📊',
      description: 'Check your latest scores',
      color: '#4cd964',
      link: '#'
    },
    {
      id: 3,
      title: 'Course Materials',
      icon: '📚',
      description: 'Access learning resources',
      color: '#ff9500',
      link: '#'
    },
    {
      id: 4,
      title: 'Ask Question',
      icon: '💬',
      description: 'Get help from teachers',
      color: '#ff2d55',
      link: '#'
    },
    {
      id: 5,
      title: 'Schedule',
      icon: '📅',
      description: 'View class timetable',
      color: '#5ac8fa',
      link: '#'
    },
    {
      id: 6,
      title: 'Resources',
      icon: '🖥️',
      description: 'Library & online tools',
      color: '#af52de',
      link: '#'
    }
  ];

  return (
    <div className="quick-actions">
      <h3>Quick Actions</h3>
      <div className="actions-grid">
        {actions.map(action => (
          <a
            key={action.id}
            href={action.link}
            className="action-card"
            style={{ '--action-color': action.color }}
          >
            <div className="action-icon" style={{ backgroundColor: action.color }}>
              {action.icon}
            </div>
            <div className="action-content">
              <div className="action-title">{action.title}</div>
              <div className="action-description">{action.description}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;