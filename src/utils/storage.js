const API_BASE = import.meta.env.VITE_API_URL || "";

async function handleResponse(res) {
  const text = await res.text();
  try {
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) throw data || { message: res.statusText };
    return data;
  } catch (err) {
    throw err;
  }
}

export async function fetchTasks() {
  const res = await fetch(`${API_BASE}/api/v1/tasks`, {
    credentials: "include",
  });

  const body = await handleResponse(res);
  return body?.data || [];
}

export async function createTask(payload) {
  const res = await fetch(`${API_BASE}/api/v1/tasks`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await handleResponse(res);
  return body?.data;
}

export async function updateTaskReq(taskId, payload) {
  const res = await fetch(`${API_BASE}/api/v1/tasks/${taskId}`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await handleResponse(res);
  return body?.data;
}

export async function deleteTaskReq(taskId) {
  const res = await fetch(`${API_BASE}/api/v1/tasks/${taskId}`, {
    method: "DELETE",
    credentials: "include",
  });
  const body = await handleResponse(res);
  return body?.data;
}

export default {
  fetchTasks,
  createTask,
  updateTaskReq,
  deleteTaskReq,
};
