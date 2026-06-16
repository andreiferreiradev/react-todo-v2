import type { Task } from "../types/task.types"
import TaskItem from "./TaskItem"

type TaskListProps = {
    tasks: Task[],
    loadTasks: () => Promise<void>
}

function TaskList({tasks, loadTasks}: TaskListProps ) {

    return (
        <div>
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} loadTasks={loadTasks} />
            ))}
            
        </div>
    )
}

export default TaskList