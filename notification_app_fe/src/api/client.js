import { loggedFetch, logEvent } from './loggingMiddleware';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://4.224.186.213/evaluation-service';
const AUTH_STORAGE_KEY = 'notification_app_auth';

function normalizeNotification(item, index = 0) {
  const type = item.Type || item.type || item.category || 'General';
  const id = item.ID || item.id || item._id || `${type}-${index}`;
  const message = item.Message || item.message || item.description || 'No details available.';
  const timestamp = item.Timestamp || item.timestamp || item.createdAt || item.date;

  return {
    ...item,
    id,
    title: item.title || `${type} Notification`,
    type,
    category: type,
    message,
    timestamp,
    read: Boolean(item.read || item.isRead || item.Read),
  };
}

function normalizeNotificationResponse(response) {
  const rawNotifications = Array.isArray(response)
    ? response
    : response?.notifications || response?.data || response?.items || [];

  return {
    ...response,
    notifications: rawNotifications.map(normalizeNotification),
  };
}

export function getAuthData() {
  try {
    return JSON.parse(window.localStorage.getItem(AUTH_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveAuthData(data) {
  if (!data) return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
}

export function getAuthHeaders() {
  const auth = getAuthData();
  if (!auth || !auth.token) {
    return {};
  }
  return {
    Authorization: `Bearer ${auth.token}`,
  };
}

export async function fetchNotifications(page = 1, limit = 10, filter = 'all') {
  const url = `${API_BASE_URL}/notifications?page=${page}&limit=${limit}&filter=${encodeURIComponent(filter)}`;
  const data = await loggedFetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  }, {
    activity: 'fetch-notifications',
    category: 'notifications',
    message: 'Fetching notifications',
  });
  return normalizeNotificationResponse(data);
}

export async function fetchPriorityNotifications() {
  const url = `${API_BASE_URL}/notifications?page=1&limit=10&filter=priority`;
  const data = await loggedFetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  }, {
    activity: 'fetch-priority',
    category: 'notifications',
    message: 'Fetching priority notifications',
  });
  const normalized = normalizeNotificationResponse(data);
  const order = { Placement: 0, Result: 1, Event: 2 };
  normalized.notifications = normalized.notifications
    .sort((a, b) => (order[a.type] ?? 9) - (order[b.type] ?? 9))
    .slice(0, 10);
  return normalized;
}

export async function markNotificationRead(id) {
  const url = `${API_BASE_URL}/notifications/${id}/read`;
  const data = await loggedFetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  }, {
    activity: 'mark-read',
    category: 'notifications',
    message: `Marking notification ${id} as read`,
  });

  await logEvent('frontend', 'info', 'user', `User opened notification ${id}`, { notificationId: id });
  return data;
}

export async function registerUser(payload) {
  const url = `${API_BASE_URL}/register`;
  const data = await loggedFetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }, {
    activity: 'register',
    category: 'authentication',
    message: 'Registering candidate',
  });
  return data;
}
