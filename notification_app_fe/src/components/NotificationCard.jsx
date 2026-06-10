function NotificationCard({ notification, onOpen }) {
  const timestamp = notification.timestamp || notification.createdAt;
  const category = notification.type || notification.category || 'General';

  return (
    <article className={`notification-card ${notification.read ? 'is-read' : 'is-unread'}`}>
      <header className="notification-head">
        <span className={`type-pill type-${String(category).toLowerCase()}`}>
          {category}
        </span>
        <span className={`read-pill ${notification.read ? 'read' : 'unread'}`}>
          {notification.read ? 'Read' : 'Unread'}
        </span>
      </header>

      <h3>{notification.title || 'Notification'}</h3>
      <p className="notification-message">{notification.message || 'No details available.'}</p>

      <footer className="notification-foot">
        <time>
          {timestamp ? new Date(timestamp).toLocaleString() : 'Date unavailable'}
        </time>
        <button type="button" onClick={onOpen}>
          {notification.read ? 'Opened' : 'Open'}
        </button>
      </footer>
      <button className="card-hit-area" type="button" onClick={onOpen} aria-label="Open notification">
        <span />
      </button>
    </article>
  );
}

export default NotificationCard;
