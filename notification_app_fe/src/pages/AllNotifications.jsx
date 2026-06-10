import { useEffect, useState } from 'react';
import { fetchNotifications, markNotificationRead } from '../api/client';
import NotificationCard from '../components/NotificationCard';
import Pagination from '../components/Pagination';

const notificationFilters = ['all', 'placement', 'result', 'event'];
const filterLabels = {
  all: 'All',
  placement: 'Placement',
  result: 'Result',
  event: 'Event',
};

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadNotifications() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchNotifications(page, limit, filter);
        setNotifications(response?.notifications ?? []);
      } catch (err) {
        setError(err.message || 'Unable to fetch notifications.');
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, [page, limit, filter]);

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

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <section className="page">
      <div className="page-hero">
        <div>
          <p className="eyebrow">Campus Notification Micro System</p>
          <h1>All Notifications</h1>
          <p>Fetch notices from the API, filter categories, paginate results, and mark every opened item as read.</p>
        </div>
        <div className="hero-metrics" aria-label="Notification summary">
          <div>
            <strong>{notifications.length}</strong>
            <span>Shown</span>
          </div>
          <div>
            <strong>{unreadCount}</strong>
            <span>Unread</span>
          </div>
        </div>
      </div>

      <div className="toolbar">
        <div className="segmented-control" aria-label="Filter notifications">
          {notificationFilters.map((option) => (
            <button
              className={filter === option ? 'active' : ''}
              key={option}
              type="button"
              onClick={() => {
                setPage(1);
                setFilter(option);
              }}
            >
              {filterLabels[option]}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="state-card">Loading notifications...</div>}
      {error && <div className="state-card error">{error}</div>}

      <div className="card-grid">
        {notifications.length === 0 && !loading && <div className="state-card">No notifications found.</div>}
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onOpen={() => handleOpen(notification)}
          />
        ))}
      </div>

      <div className="panel-footer">
        <Pagination
          page={page}
          onPrevious={() => setPage((page) => Math.max(page - 1, 1))}
          onNext={() => setPage((page) => page + 1)}
          hasPrevious={page > 1}
          hasNext={notifications.length === limit}
        />
      </div>
    </section>
  );
}

export default AllNotifications;
