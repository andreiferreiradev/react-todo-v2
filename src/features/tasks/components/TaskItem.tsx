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
  description: string;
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
    <div className="flex flex-row border border-blue-700">
      {isEditing ? (
        <div className="flex flex-col border border-amber-400 w-full">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-2">
              <input
                autoFocus
                className="border-b border-b-black"
                type="text"
                {...register("title")}
              />
              <input

                className="border-b border-b-black"
                placeholder="descrição..."
                type="text"
                {...register("description")}
              />
              <div>
                <input
                  type="date"
                />
                <select>
                  <option>Prioridade 1</option>
                  <option>Prioridade 2</option>
                  <option>Prioridade 3</option>
                  <option>Prioridade 4</option>
                </select>
                <select>
                  <option></option>
                </select>

              </div>
              <div className="flex justify-end gap-3">
                <button onClick={() => editTask()}>
                  <FaTimesCircle size={24} />
                </button>
                <button type="submit">
                  <FaSave size={24} />
                </button>
              </div>

            </div>

          </form>
        </div>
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
            <FaPen size={24} />
          </button>
          <button
            className="opacity-0 group-hover:opacity-100"
            onClick={() => removeTask(task.id)}
          >
            <FaTrash size={24} />
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
