import { useEffect, useState } from "react";
import { TaskService } from "../services/task.service";
import type { Task } from "../types/task.types";
import { FaTrash, FaPen, FaSave, FaTimesCircle } from "react-icons/fa";
import { useForm } from "react-hook-form";

type TaskProp = {
  task: Task;
  loadTasks: () => Promise<void>;
};

type FormData = {
  title: string;
};

function TaskItem({ task, loadTasks }: TaskProp) {
  const { register, handleSubmit, reset } = useForm<FormData>();

  useEffect(() => {
    reset({
      title: task.title,
    });
  }, [task, reset]);

  const [isEditing, setIsEditing] = useState(false);

  const removeTask = async (id: string) => {
    try {
      const taskService = new TaskService();

      await taskService.removeTask(id);

      await loadTasks();
    } catch (error) {
      console.log("erro ao remover task:", error);
    }
  };

  const editTask = async () => {
    setIsEditing((prev) => !prev);
  };

  async function onSubmit(data: FormData) {
    if (!data.title.trim()) {
      return;
    }

    const taskService = new TaskService();

    await taskService.updateTask(task.id, data.title);

    setIsEditing(false);

    await loadTasks();
  }

  return (
    <div className="flex flex-row">
      {isEditing ? (
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            autoFocus
            className="border-b border-b-black"
            type="text"
            {...register("title")}
          />
          <button onClick={() => editTask()}>
            <FaTimesCircle />
          </button>
          <button type="submit">
            <FaSave />
          </button>
        </form>
      ) : (
        <div className="flex flex-row group w-100">
           <input
            type="checkbox"
           />
          <p 
          id={task.id} 
          className="w-full">
            {task.title}
          </p>
          <button
            className="opacity-0 group-hover:opacity-100"
            onClick={() => editTask()}
          >
            <FaPen />
          </button>
          <button
            className="opacity-0 group-hover:opacity-100"
            onClick={() => removeTask(task.id)}
          >
            <FaTrash />
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
