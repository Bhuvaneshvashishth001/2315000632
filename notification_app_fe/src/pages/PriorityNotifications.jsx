import { useEffect, useState } from 'react';
import { fetchPriorityNotifications, markNotificationRead } from '../api/client';
import NotificationCard from '../components/NotificationCard';

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPriorityNotifications() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchPriorityNotifications();
        setNotifications(response?.notifications ?? []);
      } catch (err) {
        setError(err.message || 'Unable to fetch priority notifications.');
      } finally {
        setLoading(false);
      }
    }

    loadPriorityNotifications();
  }, []);

  const handleOpen = async (notification) => {
    if (notification.read) {
      return;
    }

    try {
      await markNotificationRead(notification.id);
      setNotifications((current) =>
        current.map((item) =>
          item.id === notification.id ? { ...item, read: true } : item
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="page">
      <div className="page-hero priority-hero">
        <div>
          <p className="eyebrow">Priority Route /priority</p>
          <h1>Priority Notifications</h1>
          <p>Top 10 notices, ordered by Placement, Result, then Event as required.</p>
        </div>
        <div className="priority-stack" aria-label="Priority order">
          <span>Placement</span>
          <span>Result</span>
          <span>Event</span>
        </div>
      </div>

      {loading && <div className="state-card">Loading priority notifications...</div>}
      {error && <div className="state-card error">{error}</div>}

      <div className="card-grid">
        {notifications.length === 0 && !loading && <div className="state-card">No priority notifications available.</div>}
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onOpen={() => handleOpen(notification)}
          />
        ))}
      </div>
    </section>
  );
}

export default PriorityNotifications;
