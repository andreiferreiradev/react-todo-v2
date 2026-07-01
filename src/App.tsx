import InputTask from "./features/tasks/components/inputTask";
import TaskList from "./features/tasks/components/TaskList";
import { useTasks } from "./features/tasks/hooks/useTasks";

function App() {
  const { tasks, isLoading, loadTasks } = useTasks();

  console.log("tasks:", tasks);

  return (
    <div  className="h-screen overflow-hidden flex justify-center bg-[#1F1F1F] text-white">
      <div className="mt-12 w-150 h-[500px] flex flex-col border border-amber-500">
        <div className="flex justify-center border border-amber-700">
          <InputTask onTaskCreated={loadTasks} />
        </div>

        <div>
          {isLoading ? (
            <p>Carregando tarefas...</p>
          ) : (
            <TaskList tasks={tasks} loadTasks={loadTasks} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
