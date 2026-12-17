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
    setError(null);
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
    try {
      const updatedTasks = await createTask(taskData);
      setTasks(updatedTasks);
    } catch (err) {
      throw new Error(err.message, { cause: err });
    }
  };

  const editTask = async (id, taskData) => {
    try {
      const updatedTasks = await updateTask(id, taskData);
      setTasks(updatedTasks);
    } catch (err) {
      throw new Error(err.message, { cause: err });
    }
  };

  const removeTask = async (id) => {
    try {
      const updatedTasks = await deleteTask(id);
      setTasks(updatedTasks);
    } catch (err) {
      throw new Error(err.message, { cause: err });
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, isLoading, error, loadTasks, addTask, editTask, removeTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);