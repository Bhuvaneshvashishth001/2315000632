const LOG_ENDPOINT = import.meta.env.VITE_LOG_API_URL || 'http://4.224.186.213/evaluation-service/logs';

export async function logEvent(source, level, category, message, metadata = {}) {
  const payload = {
    source,
    level,
    category,
    message,
    metadata,
    timestamp: new Date().toISOString(),
  };

  try {
    await fetch(LOG_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error('Logging middleware error:', error, payload);
  }
}

export function Log(source, level, category, message, metadata = {}) {
  return logEvent(source, level, category, message, metadata);
}

export async function loggedFetch(url, options = {}, logPayload = {}) {
  const { source = 'frontend', activity = 'api', category = 'request', message = 'Request started' } = logPayload;

  await logEvent(source, 'info', category, `${message} ${url}`, {
    action: activity,
    url,
    method: options.method || 'GET',
  });

  const startTime = Date.now();

  try {
    const response = await fetch(url, options);
    const duration = Date.now() - startTime;
    const text = await response.text();
    let parsedResponse = null;

    try {
      parsedResponse = text ? JSON.parse(text) : null;
    } catch (parseError) {
      parsedResponse = text;
    }

    if (!response.ok) {
      await logEvent(source, 'error', category, `Request failed (${response.status}) ${url}`, {
        duration,
        status: response.status,
        body: parsedResponse,
      });
      const responseMessage =
        parsedResponse?.message ||
        parsedResponse?.error ||
        parsedResponse?.details ||
        (typeof parsedResponse === 'string' ? parsedResponse : '');
      throw new Error(responseMessage || `Request failed: ${response.status}`);
    }

    await logEvent(source, 'info', category, `Request succeeded ${url}`, {
      duration,
      status: response.status,
    });

    return parsedResponse;
  } catch (error) {
    const duration = Date.now() - startTime;
    await logEvent(source, 'error', category, `Request error ${url}`, {
      duration,
      error: error.message,
    });
    throw error;
  }
}
