// Small helpers for talking to the Express API.
import { useEffect, useState } from "react";

export async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const err = new Error(res.status === 404 ? "not-found" : "request-failed");
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// Fetch JSON when the component loads (or when the URL changes).
export function useApi(url) {
  const [state, setState] = useState({ data: null, error: null, loading: true });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, error: null, loading: true });
    getJSON(url)
      .then((data) => !cancelled && setState({ data, error: null, loading: false }))
      .catch((error) => !cancelled && setState({ data: null, error, loading: false }));
    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Uno Mawlue` : "Uno Mawlue | Software Developer";
  }, [title]);
}