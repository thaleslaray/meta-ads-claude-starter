"use client";

// The dashboard password (DASHBOARD_SECRET) lives only in this browser tab.
const KEY = "dashboard-secret";

export function setSecret(secret: string) {
  sessionStorage.setItem(KEY, secret);
}

export function apiFetch(url: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${sessionStorage.getItem(KEY) ?? ""}`);
  // cache: 'no-store' defeats browser HTTP cache; SWR handles its own caching.
  return fetch(url, { ...init, headers, cache: "no-store" });
}
