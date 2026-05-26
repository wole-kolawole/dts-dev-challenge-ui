import type { Task, TaskStatus } from '../types';

interface TaskListProps {
  tasks: Task[];
  onStatusChange: (id: number, status: TaskStatus) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

const statusOptions: TaskStatus[] = ['pending', 'in-progress', 'completed'];

export default function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return <p>No tasks found. Add one to get started.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className="task-card" key={task.id}>
          <div className="task-card-header">
            <h3>{task.title}</h3>
            <span className={`status-pill status-${task.status.replace(' ', '-')}`}>{task.status}</span>
          </div>
          <p>{task.description ?? 'No description provided.'}</p>
          <p className="due-date">Due: {new Date(task.dueDate).toLocaleString()}</p>
          <div className="task-actions">
            <label>
              Status
              <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <button className="delete-button" type="button" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
