import React, { useState } from 'react';
import NotificationCenter from './NotificationCenter';
import Calendar from './Calendar';
import ProgressTracker from './ProgressTracker';
import QuickActions from './QuickActions';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Enhanced Mock data with more subjects and grades
  const studentData = {
    name: 'John Doe',
    studentId: 'STU2024001',
    grade: 'Grade 12',
    attendance: 95,
    overallGrade: 'A-',
    upcomingClasses: [
      { id: 1, subject: 'Mathematics', time: '09:00 AM', room: 'Room 101' },
      { id: 2, subject: 'Physics', time: '11:00 AM', room: 'Room 203' },
      { id: 3, subject: 'English Literature', time: '02:00 PM', room: 'Room 105' },
      { id: 4, subject: 'Computer Science', time: '03:30 PM', room: 'Lab 301' }
    ],
    recentGrades: [
      { subject: 'Mathematics', grade: 'A', date: '2024-01-15', type: 'Exam' },
      { subject: 'Physics', grade: 'B+', date: '2024-01-12', type: 'Lab Report' },
      { subject: 'Chemistry', grade: 'A-', date: '2024-01-10', type: 'Test' },
      { subject: 'English Literature', grade: 'A', date: '2024-01-08', type: 'Essay' },
      { subject: 'Computer Science', grade: 'A+', date: '2024-01-05', type: 'Project' },
      { subject: 'History', grade: 'B', date: '2024-01-03', type: 'Research Paper' },
      { subject: 'Biology', grade: 'B+', date: '2024-01-02', type: 'Lab Practical' },
      { subject: 'Spanish', grade: 'A-', date: '2024-01-18', type: 'Oral Exam' },
      { subject: 'Economics', grade: 'B+', date: '2024-01-16', type: 'Case Study' },
      { subject: 'Art History', grade: 'A', date: '2024-01-14', type: 'Presentation' }
    ],
    assignments: [
      { id: 1, title: 'Math Homework #5', subject: 'Mathematics', dueDate: '2024-01-20', status: 'Pending', priority: 'High' },
      { id: 2, title: 'Physics Lab Report', subject: 'Physics', dueDate: '2024-01-18', status: 'Completed', priority: 'Medium' },
      { id: 3, title: 'English Essay - Shakespeare', subject: 'English Literature', dueDate: '2024-01-22', status: 'Pending', priority: 'High' },
      { id: 4, title: 'Programming Project', subject: 'Computer Science', dueDate: '2024-01-25', status: 'In Progress', priority: 'High' },
      { id: 5, title: 'Chemistry Experiment', subject: 'Chemistry', dueDate: '2024-01-19', status: 'Pending', priority: 'Medium' },
      { id: 6, title: 'History Presentation', subject: 'History', dueDate: '2024-01-24', status: 'Not Started', priority: 'Low' }
    ],
    subjectGrades: {
      'Mathematics': { grade: 'A-', progress: 88, assignments: 15, completed: 13 },
      'Physics': { grade: 'B+', progress: 85, assignments: 12, completed: 10 },
      'Chemistry': { grade: 'A-', progress: 90, assignments: 14, completed: 12 },
      'English Literature': { grade: 'A', progress: 92, assignments: 10, completed: 9 },
      'Computer Science': { grade: 'A+', progress: 95, assignments: 8, completed: 8 },
      'History': { grade: 'B', progress: 82, assignments: 11, completed: 9 },
      'Biology': { grade: 'B+', progress: 84, assignments: 13, completed: 11 },
      'Geography': { grade: 'A-', progress: 87, assignments: 9, completed: 8 },
      'Art': { grade: 'A', progress: 94, assignments: 7, completed: 6 },
      'Physical Education': { grade: 'A', progress: 96, assignments: 5, completed: 5 },
      'Spanish': { grade: 'A-', progress: 89, assignments: 10, completed: 9 },
      'French': { grade: 'B+', progress: 83, assignments: 8, completed: 7 },
      'Economics': { grade: 'B+', progress: 86, assignments: 12, completed: 10 },
      'Business Studies': { grade: 'A-', progress: 88, assignments: 11, completed: 9 },
      'Psychology': { grade: 'A', progress: 91, assignments: 9, completed: 8 },
      'Sociology': { grade: 'B+', progress: 85, assignments: 10, completed: 8 },
      'Music': { grade: 'A', progress: 93, assignments: 6, completed: 6 },
      'Drama': { grade: 'A-', progress: 89, assignments: 7, completed: 6 },
      'Computer Graphics': { grade: 'A+', progress: 97, assignments: 8, completed: 8 },
      'Statistics': { grade: 'B+', progress: 84, assignments: 13, completed: 11 }
    }
  };

  return (
    <div className="dashboard">
      {/* Updated Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Student Dashboard</h1>
          <div className="student-info">
            <span>Welcome, {studentData.name}</span>
            <span>{studentData.studentId} • {studentData.grade}</span>
          </div>
        </div>
        <div className="header-right">
          <NotificationCenter />
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav">
        <button 
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={activeTab === 'grades' ? 'active' : ''}
          onClick={() => setActiveTab('grades')}
        >
          Grades
        </button>
        <button 
          className={activeTab === 'schedule' ? 'active' : ''}
          onClick={() => setActiveTab('schedule')}
        >
          Schedule
        </button>
        <button 
          className={activeTab === 'assignments' ? 'active' : ''}
          onClick={() => setActiveTab('assignments')}
        >
          Assignments
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        {activeTab === 'overview' && <OverviewTab data={studentData} />}
        {activeTab === 'grades' && <GradesTab data={studentData} />}
        {activeTab === 'schedule' && <ScheduleTab data={studentData} />}
        {activeTab === 'assignments' && <AssignmentsTab data={studentData} />}
      </main>

      {/* Footer */}
      <DashboardFooter />
    </div>
  );
};

// Updated Overview Tab Component with New Components
const OverviewTab = ({ data }) => {
  return (
    <div className="overview-tab">
      <QuickActions />
      
      <div className="overview-grid">
        <div className="main-content">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Overall Grade</h3>
              <div className="stat-value">{data.overallGrade}</div>
              <div className="stat-subtitle">{Object.keys(data.subjectGrades).length} Subjects</div>
            </div>
            <div className="stat-card">
              <h3>Attendance</h3>
              <div className="stat-value">{data.attendance}%</div>
              <div className="stat-subtitle">This Semester</div>
            </div>
            <div className="stat-card">
              <h3>Pending Assignments</h3>
              <div className="stat-value">
                {data.assignments.filter(a => a.status === 'Pending' || a.status === 'In Progress').length}
              </div>
              <div className="stat-subtitle">To complete</div>
            </div>
            <div className="stat-card">
              <h3>Completed</h3>
              <div className="stat-value">
                {data.assignments.filter(a => a.status === 'Completed').length}
              </div>
              <div className="stat-subtitle">Assignments</div>
            </div>
          </div>

          <div className="overview-sections">
            <div className="section">
              <h3>Upcoming Classes</h3>
              <div className="class-list">
                {data.upcomingClasses.map(classItem => (
                  <div key={classItem.id} className="class-item">
                    <div className="class-info">
                      <div className="class-subject">{classItem.subject}</div>
                      <div className="class-details">
                        {classItem.time} • {classItem.room}
                      </div>
                    </div>
                    <div className="class-status">Upcoming</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="section">
              <h3>Recent Grades</h3>
              <div className="grades-list">
                {data.recentGrades.map((grade, index) => (
                  <div key={index} className="grade-item">
                    <div className="grade-info">
                      <div className="grade-subject">{grade.subject}</div>
                      <div className="grade-type">{grade.type}</div>
                    </div>
                    <div className={`grade-value grade-${grade.grade.replace('+', 'plus').replace('-', 'minus')}`}>
                      {grade.grade}
                    </div>
                    <div className="grade-date">{grade.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="sidebar">
          <ProgressTracker data={data.subjectGrades} />
          <Calendar />
        </div>
      </div>
    </div>
  );
};

// Updated Grades Tab Component with More Subjects
const GradesTab = ({ data }) => {
  const subjects = Object.entries(data.subjectGrades);
  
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

  // Calculate grade distribution
  const gradeDistribution = subjects.reduce((acc, [_, info]) => {
    acc[info.grade] = (acc[info.grade] || 0) + 1;
    return acc;
  }, {});

  const totalSubjects = subjects.length;

  return (
    <div className="grades-tab">
      <div className="grades-header">
        <h2>Academic Performance</h2>
        <div className="grades-summary">
          <div className="summary-card">
            <span className="summary-label">Overall GPA</span>
            <span className="summary-value">3.68</span>
          </div>
          <div className="summary-card">
            <span className="summary-label">Subjects</span>
            <span className="summary-value">{totalSubjects}</span>
          </div>
          <div className="summary-card">
            <span className="summary-label">Top Subject</span>
            <span className="summary-value">Computer Graphics</span>
          </div>
        </div>
      </div>

      <div className="grades-grid">
        {subjects.map(([subject, info]) => (
          <div key={subject} className="subject-grade-card">
            <div className="subject-header">
              <h4>{subject}</h4>
              <div 
                className="subject-grade"
                style={{ color: getGradeColor(info.grade) }}
              >
                {info.grade}
              </div>
            </div>
            
            <div className="grade-progress">
              <div className="progress-info">
                <span>Progress</span>
                <span>{info.progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{
                    width: `${info.progress}%`,
                    background: getGradeColor(info.grade)
                  }}
                ></div>
              </div>
            </div>

            <div className="assignment-count">
              <span>Assignments: {info.completed}/{info.assignments}</span>
            </div>

            <div className="performance-indicator">
              <div className="indicator-dot" style={{ backgroundColor: getGradeColor(info.grade) }}></div>
              <span>
                {info.grade === 'A+' || info.grade === 'A' ? 'Excellent' :
                 info.grade === 'A-' || info.grade === 'B+' ? 'Good' :
                 info.grade === 'B' || info.grade === 'B-' ? 'Satisfactory' : 'Needs Improvement'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grade-distribution">
        <h3>Grade Distribution ({totalSubjects} Subjects)</h3>
        <div className="distribution-chart">
          <div className="distribution-bar a-plus" style={{ height: `${((gradeDistribution['A+'] || 0) / totalSubjects) * 100}%` }}>
            <span>A+</span>
            <span>{Math.round(((gradeDistribution['A+'] || 0) / totalSubjects) * 100)}%</span>
          </div>
          <div className="distribution-bar a" style={{ height: `${((gradeDistribution['A'] || 0) / totalSubjects) * 100}%` }}>
            <span>A</span>
            <span>{Math.round(((gradeDistribution['A'] || 0) / totalSubjects) * 100)}%</span>
          </div>
          <div className="distribution-bar a-minus" style={{ height: `${((gradeDistribution['A-'] || 0) / totalSubjects) * 100}%` }}>
            <span>A-</span>
            <span>{Math.round(((gradeDistribution['A-'] || 0) / totalSubjects) * 100)}%</span>
          </div>
          <div className="distribution-bar b-plus" style={{ height: `${((gradeDistribution['B+'] || 0) / totalSubjects) * 100}%` }}>
            <span>B+</span>
            <span>{Math.round(((gradeDistribution['B+'] || 0) / totalSubjects) * 100)}%</span>
          </div>
          <div className="distribution-bar b" style={{ height: `${((gradeDistribution['B'] || 0) / totalSubjects) * 100}%` }}>
            <span>B</span>
            <span>{Math.round(((gradeDistribution['B'] || 0) / totalSubjects) * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Updated Schedule Tab Component
const ScheduleTab = ({ data }) => {
  const weeklySchedule = [
    { 
      day: 'Monday', 
      classes: [
        'Mathematics (9:00 AM)',
        'Physics (11:00 AM)',
        'Computer Science Lab (2:00 PM)'
      ] 
    },
    { 
      day: 'Tuesday', 
      classes: [
        'English Literature (9:00 AM)',
        'Chemistry (11:00 AM)',
        'History (2:00 PM)'
      ] 
    },
    { 
      day: 'Wednesday', 
      classes: [
        'Mathematics (9:00 AM)',
        'Biology (11:00 AM)',
        'Art (2:00 PM)'
      ] 
    },
    { 
      day: 'Thursday', 
      classes: [
        'Physics (9:00 AM)',
        'English Literature (11:00 AM)',
        'Geography (2:00 PM)'
      ] 
    },
    { 
      day: 'Friday', 
      classes: [
        'Chemistry (9:00 AM)',
        'Mathematics (11:00 AM)',
        'Physical Education (2:00 PM)'
      ] 
    }
  ];

  return (
    <div className="schedule-tab">
      <h2>Weekly Schedule</h2>
      <div className="schedule-grid">
        {weeklySchedule.map(daySchedule => (
          <div key={daySchedule.day} className="day-schedule">
            <h3>{daySchedule.day}</h3>
            <div className="classes-list">
              {daySchedule.classes.map((cls, index) => (
                <div key={index} className="schedule-class">
                  <span className="class-time">{cls.split('(')[1].replace(')', '')}</span>
                  <span className="class-name">{cls.split('(')[0].trim()}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Updated Assignments Tab Component
const AssignmentsTab = ({ data }) => {
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return '#e74c3c';
      case 'Medium': return '#f39c12';
      case 'Low': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="assignments-tab">
      <div className="assignments-header">
        <h2>Assignments</h2>
        <div className="assignments-stats">
          <span>Total: {data.assignments.length}</span>
          <span>Pending: {data.assignments.filter(a => a.status === 'Pending' || a.status === 'In Progress').length}</span>
          <span>Completed: {data.assignments.filter(a => a.status === 'Completed').length}</span>
        </div>
      </div>

      <div className="assignments-list">
        {data.assignments.map(assignment => (
          <div key={assignment.id} className="assignment-card">
            <div className="assignment-header">
              <div className="assignment-title-section">
                <h4>{assignment.title}</h4>
                <span className={`priority ${assignment.priority.toLowerCase()}`}>
                  {assignment.priority}
                </span>
              </div>
              <span className={`status ${assignment.status.toLowerCase().replace(' ', '-')}`}>
                {assignment.status}
              </span>
            </div>
            <div className="assignment-details">
              <span className="subject">{assignment.subject}</span>
              <span className="due-date">
                <strong>Due:</strong> {assignment.dueDate}
              </span>
            </div>
            <div className="assignment-actions">
              {assignment.status !== 'Completed' && (
                <>
                  <button className="submit-btn">Submit Work</button>
                  <button className="view-btn">View Details</button>
                </>
              )}
              {assignment.status === 'Completed' && (
                <button className="review-btn">View Feedback</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Footer Component
const DashboardFooter = () => {
  return (
    <footer className="dashboard-footer">
      <div className="footer-content">
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact">Contact Support</a>
          <a href="#help">Help Center</a>
        </div>
        <div className="footer-copyright">
          © 2024 Student Dashboard. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Dashboard;