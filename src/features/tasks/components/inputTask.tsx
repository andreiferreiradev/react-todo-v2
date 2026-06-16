import { useForm } from "react-hook-form";
import { TaskService } from "../services/task.service";

type FormData = {
    title: string;
}

type InputTaskProps = {
    onTaskCreated: () => Promise<void>
}

function InputTask({onTaskCreated}: InputTaskProps) {

    const {register, handleSubmit, reset} = useForm<FormData>();

    async function onSubmit(data: FormData) {

        if(!data.title.trim()) {
            return;
        }

        const taskService = new TaskService();

        await taskService.createTask({title: data.title})

        await onTaskCreated();

        reset();
    }
    


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-10">
        <input
          className="border-b border-b-black"
          type="text"
          placeholder="Informe uma tarefa"
          {...register("title")}
        ></input>
        <button type="submit">Enviar</button>
      </div>
    </form>
  );
}

export default InputTask;
