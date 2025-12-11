import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const loginUser = async (username, password) => {
    const response = await api.post('/login/', { username, password });
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await api.post('/register/', userData);
    return response.data;
};

export const getBlogs = async () => {
    const response = await api.get('/blogs/');
    return response.data;
};

export const getBlog = async (id) => {
    const response = await api.get(`/blogs/${id}/`);
    return response.data;
};

export const createBlog = async (blogData, token) => {
    const response = await api.post('/blogs/', blogData, {
        headers: {
            'Authorization': `Token ${token}`,
            'Content-Type': 'multipart/form-data',
        }
    });
    return response.data;
};

export const updateBlog = async (id, blogData, token) => {
    const response = await api.put(`/blogs/${id}/`, blogData, {
        headers: {
            'Authorization': `Token ${token}`,
            'Content-Type': 'multipart/form-data',
        }
    });
    return response.data;
};

export const deleteBlog = async (id, token) => {
    await api.delete(`/blogs/${id}/`, {
        headers: {
            'Authorization': `Token ${token}`,
        }
    });
};

export const getCategories = async () => {
    const response = await api.get('/categories/');
    return response.data;
};

export default api;
