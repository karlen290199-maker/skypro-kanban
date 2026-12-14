/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/api';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTasks = async () => {
    setIsLoading(true);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      await loadTasks();
    };
    init();
  }, []);

  const addTask = async (taskData) => {
    const updatedTasks = await createTask(taskData);
    setTasks(updatedTasks);
  };

  const editTask = async (id, taskData) => {
    const updatedTasks = await updateTask(id, taskData);
    setTasks(updatedTasks);
  };

  const removeTask = async (id) => {
    const updatedTasks = await deleteTask(id);
    setTasks(updatedTasks);
  };

  return (
    <TaskContext.Provider value={{ tasks, isLoading, error, loadTasks, addTask, editTask, removeTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);