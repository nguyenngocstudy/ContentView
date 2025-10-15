import axios from 'axios';
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
export const API_URL = $`${apiBaseUrl}/api/auth/`;

export async function register(username, password) {
    debugger
    const response = await axios.post(`${API_URL}register`, { username, password });
    if (response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
}

export async function login(username, password) {
    const response = await axios.post(`${API_URL}login`, { username, password });
    if (response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
}

export function logout() {
    localStorage.removeItem('user');
}

export function getCurrentUser() {
    return JSON
}