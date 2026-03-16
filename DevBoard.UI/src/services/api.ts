const BASE_URL = 'https://localhost:7098/api';

const getToken = () => localStorage.getItem('token');

const headers = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`
});

// Auth
export const authAPI = {
  register: async (data: { username: string; email: string; password: string; role: string }) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  login: async (data: { email: string; password: string }) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  me: async () => {
    const res = await fetch(`${BASE_URL}/auth/me`, { headers: headers() });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
};

// Projects
export const projectsAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/projects`, { headers: headers() });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  getById: async (id: number) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`, { headers: headers() });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  create: async (data: { name: string; description?: string }) => {
    const res = await fetch(`${BASE_URL}/projects`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  update: async (id: number, data: { name?: string; description?: string; status?: string }) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  delete: async (id: number) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'DELETE',
      headers: headers()
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
};

// Tasks
export const tasksAPI = {
  getByProject: async (projectId: number) => {
    const res = await fetch(`${BASE_URL}/tasks/project/${projectId}`, { headers: headers() });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  create: async (data: { title: string; description?: string; priority: string; projectId: number; assignedTo?: number }) => {
    const res = await fetch(`${BASE_URL}/tasks`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  update: async (id: number, data: { title?: string; description?: string; status?: string; priority?: string; assignedTo?: number }) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  move: async (id: number, status: string) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}/move`, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  delete: async (id: number) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: headers()
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
};

// Comments
export const commentsAPI = {
  create: async (data: { content: string; taskId: number }) => {
    const res = await fetch(`${BASE_URL}/comments`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  delete: async (id: number) => {
    const res = await fetch(`${BASE_URL}/comments/${id}`, {
      method: 'DELETE',
      headers: headers()
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
};