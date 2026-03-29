const API_URL = "http://localhost:3001/api";

export const studentApi = {
  getDatabaseStatus: async () => {
    const res = await fetch(`${API_URL}/database/status`);
    return res.json();
  },

  addStudent: async (data) => {
    const res = await fetch(`${API_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
  },

  deleteStudent: async (id) => {
    const res = await fetch(`${API_URL}/students/${id}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
  },

  searchStudent: async (type, query) => {
    const res = await fetch(
      `${API_URL}/students/search?type=${encodeURIComponent(type)}&query=${encodeURIComponent(query)}`
    );
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
  },
};