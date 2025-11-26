import React, { useState } from 'react';
import './Calendar.css';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const events = [
    {
      id: 1,
      title: 'Math Exam',
      date: new Date(2024, 0, 15),
      type: 'exam',
      subject: 'Mathematics'
    },
    {
      id: 2,
      title: 'Physics Lab',
      date: new Date(2024, 0, 16),
      type: 'lab',
      subject: 'Physics'
    },
    {
      id: 3,
      title: 'English Essay Due',
      date: new Date(2024, 0, 18),
      type: 'assignment',
      subject: 'English'
    },
    {
      id: 4,
      title: 'Chemistry Test',
      date: new Date(2024, 0, 20),
      type: 'exam',
      subject: 'Chemistry'
    }
  ];

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const getEventsForDate = (date) => {
    return events.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Previous month days
    const prevMonthDays = getDaysInMonth(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    for (let i = firstDay - 1; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, prevMonthDays - i);
      days.push(
        <div key={`prev-${i}`} className="calendar-day other-month">
          {prevMonthDays - i}
        </div>
      );
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const dayEvents = getEventsForDate(date);
      const isToday = new Date().toDateString() === date.toDateString();
      const isSelected = selectedDate.toDateString() === date.toDateString();

      days.push(
        <div
          key={`current-${i}`}
          className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
          onClick={() => setSelectedDate(date)}
        >
          <div className="day-number">{i}</div>
          <div className="day-events">
            {dayEvents.slice(0, 2).map(event => (
              <div
                key={event.id}
                className={`event-dot ${event.type}`}
                title={`${event.title} - ${event.subject}`}
              />
            ))}
            {dayEvents.length > 2 && (
              <div className="more-events">+{dayEvents.length - 2}</div>
            )}
          </div>
        </div>
      );
    }

    // Next month days
    const totalCells = 42; // 6 weeks
    const nextMonthDays = totalCells - days.length;
    for (let i = 1; i <= nextMonthDays; i++) {
      days.push(
        <div key={`next-${i}`} className="calendar-day other-month">
          {i}
        </div>
      );
    }

    return days;
  };

  const selectedDateEvents = getEventsForDate(selectedDate);

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button onClick={() => navigateMonth(-1)} className="nav-button">
          ‹
        </button>
        <h3>
          {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
        </h3>
        <button onClick={() => navigateMonth(1)} className="nav-button">
          ›
        </button>
      </div>

      <div className="calendar-grid">
        <div className="calendar-weekday">Sun</div>
        <div className="calendar-weekday">Mon</div>
        <div className="calendar-weekday">Tue</div>
        <div className="calendar-weekday">Wed</div>
        <div className="calendar-weekday">Thu</div>
        <div className="calendar-weekday">Fri</div>
        <div className="calendar-weekday">Sat</div>
        {renderCalendar()}
      </div>

      {selectedDateEvents.length > 0 && (
        <div className="selected-date-events">
          <h4>Events on {selectedDate.toLocaleDateString()}</h4>
          {selectedDateEvents.map(event => (
            <div key={event.id} className="event-item">
              <div className={`event-type ${event.type}`}></div>
              <div className="event-details">
                <div className="event-title">{event.title}</div>
                <div className="event-subject">{event.subject}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Calendar;