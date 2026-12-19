const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export const isLiveApi = Boolean(BASE_URL);

/**
 * Shared HTTP wrapper for future backend integration.
 * When VITE_API_BASE_URL is unset, services gracefully resolve local dummy data.
 */
export async function apiRequest(path, options = {}) {
  if (!BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured; using dummy data.");
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const message = await res.text().catch(() => res.statusText);
    throw new Error(message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export function mockDelay(data, ms = 120) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), ms);
  });
}
