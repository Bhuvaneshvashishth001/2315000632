# Notification System Design

## Overview
This frontend implementation is built as a React single-page app with two main routes:

- `/` – All Notifications
- `/priority` – Priority Notifications

## Architecture

- `src/api/loggingMiddleware.js` handles logging middleware and sends logs to the evaluation service logging endpoint.
- `src/api/client.js` handles all notification API calls and wraps them with the logging middleware.
- Pages call API functions, and user actions trigger logging events.

## Logging Middleware

The middleware is integrated from the first network function:

- `logEvent(...)` sends a POST to `http://4.224.186.213/evaluation-service/logs`.
- `loggedFetch(...)` logs request start, success, and failure around API calls.

## Notification Features

- Fetch notifications with pagination and filter.
- Show unread/read status.
- Mark notification as read when opened.
- Priority page shows top 10 notifications.

## Submission Requirements

- Public GitHub repo name must be `2315000632`.
- Include this folder structure and React frontend code.
- Provide screenshots for desktop/mobile views of both pages.
