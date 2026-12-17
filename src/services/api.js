const BASE_URL = 'https://wedev-api.sky.pro/api';

const handleNetworkError = (error) => {
  if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
    throw new Error('Сервер недоступен. Попробуйте позже.', { cause: error });
  }
};

export async function fetchTasks() {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/kanban`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка загрузки');
    return data.tasks;
  } catch (error) {
    handleNetworkError(error);
    throw new Error(error.message || 'Ошибка загрузки задач', { cause: error });
  }
}

export async function createTask(taskData) {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/kanban`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(taskData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка создания');
    return data.tasks;
  } catch (error) {
    handleNetworkError(error);
    throw new Error(error.message || 'Ошибка создания задачи', { cause: error });
  }
}

export async function updateTask(id, taskData) {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/kanban/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(taskData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка изменения');
    return data.tasks;
  } catch (error) {
    handleNetworkError(error);
    throw new Error(error.message || 'Ошибка изменения задачи', { cause: error });
  }
}

export async function deleteTask(id) {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/kanban/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'text/plain',
      },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка удаления');
    return data.tasks;
  } catch (error) {
    handleNetworkError(error);
    throw new Error(error.message || 'Ошибка удаления задачи', { cause: error });
  }
}

export async function loginUser(login, password) {
  try {
    const response = await fetch(`${BASE_URL}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ login, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Неверный логин или пароль');
    return data.user;
  } catch (error) {
    handleNetworkError(error);
    throw new Error(error.message || 'Ошибка входа', { cause: error });
  }
}

export async function fetchTaskById(id) {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/kanban/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка загрузки задачи');
    return data.task;
  } catch (error) {
    handleNetworkError(error);
    throw new Error(error.message || 'Ошибка загрузки задачи', { cause: error });
  }
}

export async function registerUser(login, password, name) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (users.some((u) => u.login === login)) {
    throw new Error('Пользователь с таким логином уже существует');
  }
  const newUser = { login, password, name };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  return newUser;
}