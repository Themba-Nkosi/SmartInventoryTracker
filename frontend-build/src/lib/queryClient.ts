import { QueryClient } from "@tanstack/react-query";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-render-backend.onrender.com';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey, signal }) => {
        const url = `${API_BASE_URL}${queryKey[0]}`;
        const res = await fetch(url, {
          signal,
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) {
          if (res.status >= 500) {
            throw new Error(`${res.status}: ${res.statusText}`);
          }

          if (res.status === 404) {
            throw new Error(`${res.status}: ${res.statusText}`);
          }

          if (res.status === 401) {
            throw new Error(`${res.status}: Unauthorized`);
          }

          const errorData = await res.text();
          throw new Error(`${res.status}: ${errorData || res.statusText}`);
        }

        if (res.status === 204) {
          return null;
        }

        return res.json();
      },
    },
  },
});

export async function apiRequest(url: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!res.ok) {
    if (res.status >= 500) {
      throw new Error(`${res.status}: ${res.statusText}`);
    }

    if (res.status === 404) {
      throw new Error(`${res.status}: ${res.statusText}`);
    }

    if (res.status === 401) {
      throw new Error(`${res.status}: Unauthorized`);
    }

    const errorData = await res.text();
    throw new Error(`${res.status}: ${errorData || res.statusText}`);
  }

  if (res.status === 204) {
    return null;
  }

  return res.json();
}