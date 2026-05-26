import { FormEvent, useState } from 'react';
import type { CreateTaskRequest, TaskStatus } from '../types';

interface TaskFormProps {
  onSave: (task: CreateTaskRequest) => Promise<void>;
}

const statusOptions: TaskStatus[] = ['pending', 'in-progress', 'completed'];

export default function TaskForm({ onSave }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !dueDate) {
      setError('Please provide a title and due date.');
      return;
    }

    setError('');

    await onSave({
      title: title.trim(),
      description: description.trim() || undefined,
      status,
      dueDate,
    });

    setTitle('');
    setDescription('');
    setStatus('pending');
    setDueDate('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Create a Task</h2>
      {error && <div className="form-error">{error}</div>}
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional description" />
      </label>
      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        Due date
        <input type="datetime-local" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </label>
      <button type="submit">Add Task</button>
    </form>
  );
}
