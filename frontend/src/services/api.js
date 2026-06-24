const BASE = "http://127.0.0.1:5001/api";

async function request(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const fetchTrending = () =>
  request(`${BASE}/trending`);

export const fetchRecommendations = (filters, page = 1) =>
  request(`${BASE}/recommendations`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ ...filters, page }),
  });

export const fetchDetails = (mediaType, id, platformIds = [], region = "US") =>
  request(`${BASE}/details/${mediaType}/${id}?platforms=${platformIds.join(",")}&region=${region}`);