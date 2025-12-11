
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api";

function getAuthHeader(token) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

export async function fetchCategories(token) {
  const res = await axios.get(`${API_BASE}/categories/`, getAuthHeader(token));
  return res.data; 
}

export async function createCategory(name, token) {
  const res = await axios.post(
    `${API_BASE}/categories/`,
    { name },
    getAuthHeader(token)
  );
  return res.data;
}

export async function updateCategory(id, name, token) {
  const res = await axios.put(
    `${API_BASE}/categories/${id}/`,
    { name },
    getAuthHeader(token)
  );
  return res.data;
}

export async function deleteCategory(id, token) {
  const res = await axios.delete(
    `${API_BASE}/categories/${id}/`,
    getAuthHeader(token)
  );
  return res.data;
}
