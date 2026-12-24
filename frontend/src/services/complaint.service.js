import { useState, useEffect } from "react";
export const categories = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];
export const statuses = ["Pending", "In Progress", "Resolved"];
export async function request(path, method = "GET", body) {
  const response = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data)
    throw Error(data?.error || "Service unavailable. Please try again.");
  return data;
}
export function useData(path) {
  const [state, set] = useState({});
  useEffect(() => {
    let active = true;
    request(path).then(
      (data) => active && set({ path, data }),
      (err) => active && set({ path, error: err.message }),
    );
    return () => {
      active = false;
    };
  }, [path]);
  return state.path === path ? state : {};
}
