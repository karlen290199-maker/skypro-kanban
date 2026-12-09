import axios from 'axios';

const BASE_URL = 'https://wedev-api.sky.pro/api';

export async function fetchTasks() {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${BASE_URL}/kanban`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Ошибка загрузки задач', { cause: error });
  }
}

export async function createTask(taskData) {
  try {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    Object.keys(taskData).forEach(key => formData.append(key, taskData[key]));

    const response = await axios.post(`${BASE_URL}/kanban`, formData, {
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data' 
      },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Ошибка создания задачи', { cause: error });
  }
}

export async function updateTask(id, taskData) {
  try {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    Object.keys(taskData).forEach(key => formData.append(key, taskData[key]));

    const response = await axios.put(`${BASE_URL}/kanban/${id}`, formData, {
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data' 
      },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Ошибка изменения задачи', { cause: error });
  }
}

export async function deleteTask(id) {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.delete(`${BASE_URL}/kanban/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Ошибка удаления задачи', { cause: error });
  }
}

export async function loginUser(login, password) {
  try {
    const response = await fetch(`${BASE_URL}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ login, password })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Неверный логин или пароль', { cause: data });
    
    return data.user; 
  } catch (error) {
    throw new Error(error.message || 'Ошибка входа', { cause: error });
  }
}

export async function fetchTaskById(id) {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${BASE_URL}/kanban/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.task;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Ошибка загрузки задачи', { cause: error });
  }
}