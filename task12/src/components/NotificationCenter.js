import React, { useState } from 'react';
import './NotificationCenter.css';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Assignment Posted',
      message: 'Math homework #5 has been posted. Due date: 2024-01-25',
      type: 'assignment',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      title: 'Grade Updated',
      message: 'Your Physics test grade has been updated to A-',
      type: 'grade',
      time: '1 day ago',
      read: false
    },
    {
      id: 3,
      title: 'Class Cancelled',
      message: 'Chemistry lab scheduled for tomorrow is cancelled',
      type: 'alert',
      time: '2 days ago',
      read: true
    },
    {
      id: 4,
      title: 'School Event',
      message: 'Science fair registration ends this Friday',
      type: 'event',
      time: '3 days ago',
      read: true
    }
  ]);

  const [isOpen, setIsOpen] = useState(false);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <div className="notification-center">
      <button 
        className="notification-icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        🔔
        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
      </button>

      {isOpen && (
        <div className="notification-panel">
          <div className="notification-header">
            <h3>Notifications</h3>
            <div className="notification-actions">
              {unreadCount > 0 && (
                <button onClick={markAllAsRead} className="mark-all-read">
                  Mark all as read
                </button>
              )}
              <button onClick={() => setIsOpen(false)} className="close-btn">
                ×
              </button>
            </div>
          </div>

          <div className="notification-list">
            {notifications.length === 0 ? (
              <div className="no-notifications">No notifications</div>
            ) : (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'} ${notification.type}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-icon-type">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <div className="notification-title">{notification.title}</div>
                    <div className="notification-message">{notification.message}</div>
                    <div className="notification-time">{notification.time}</div>
                  </div>
                  {!notification.read && <div className="unread-dot"></div>}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const getNotificationIcon = (type) => {
  switch (type) {
    case 'assignment':
      return '📝';
    case 'grade':
      return '📊';
    case 'alert':
      return '⚠️';
    case 'event':
      return '🎉';
    default:
      return '🔔';
  }
};

export default NotificationCenter;