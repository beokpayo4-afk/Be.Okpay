/**
 * Frontend API client for BE.OKPAY FastAPI Authentication endpoints.
 */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1'
).replace(/\/+$/, '');

async function apiRequest(path, options = {}) {
  const { headers = {}, ...rest } = options;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      ...rest,
    });
  } catch {
    throw new Error(
      `Unable to connect to the BE.OKPAY backend server (${API_BASE_URL}). Please try again in a moment.`
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const detail = data?.detail;
    if (Array.isArray(detail) && detail.length > 0) {
      throw new Error(detail[0]?.msg || 'Please check your input fields.');
    }
    throw new Error(
      typeof detail === 'string'
        ? detail
        : 'Request failed. Please verify your details and try again.'
    );
  }

  return data;
}

export function loginRequest({ identifier, password, role }) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password, role }),
  });
}

export function registerRequest(payload) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchCurrentUser(token) {
  return apiRequest('/auth/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
