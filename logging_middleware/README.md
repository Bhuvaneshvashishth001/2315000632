# Logging Middleware

This folder contains the logging middleware concept required by the assessment.

## Goal
Send logs for each important action in the frontend app to the evaluation service.

## Implementation

- `logEvent(source, level, category, message, metadata)`
- `loggedFetch(url, options, logPayload)` wraps network requests to send logs before and after each API call.

## Usage

Import from the React app and use in all API methods and user interactions:

```js
import { fetchNotifications, markNotificationRead } from './api/client';
```

The middleware is part of the code path from the first network request onward.
