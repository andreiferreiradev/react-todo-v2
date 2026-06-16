/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { TaskService } from "../services/task.service";
import type { Task } from "../types/task.types";

const taskService = new TaskService();

export function useTasks() {
    
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  async function loadTasks() {
    try {
      const data = await taskService.list();

      setTasks(data);
    } catch (error) {
      console.error("Erro ao buscar tasks:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return {
    tasks,
    isLoading,
    loadTasks,
  };
}