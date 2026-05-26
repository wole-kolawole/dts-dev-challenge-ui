import { useEffect, useState } from 'react';
import { createTask, deleteTask, fetchTasks, updateTaskStatus } from './api/tasks';
import type { CreateTaskRequest, Task } from './types';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    setLoading(true);
    setError('');

    try {
      const items = await fetchTasks();
      setTasks(items);
    } catch (err) {
      console.error(err);
      setError('Unable to load tasks. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(task: CreateTaskRequest) {
    setError('');
    try {
      const created = await createTask(task);
      setTasks((current) => [...current, created]);
    } catch (err) {
      console.error(err);
      setError('Failed to create task.');
    }
  }

  async function handleStatusChange(id: number, status: Task['status']) {
    setError('');
    try {
      const updated = await updateTaskStatus(id, status);
      setTasks((current) => current.map((task) => (task.id === id ? updated : task)));
    } catch (err) {
      console.error(err);
      setError('Failed to update task status.');
    }
  }

  async function handleDelete(id: number) {
    setError('');
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch (err) {
      console.error(err);
      setError('Failed to delete task.');
    }
  }

  return (
    <div className="app-shell">
      <header>
        <h1>DTS Caseworker Task Manager</h1>
        <p>Track tasks, update statuses, and keep case work moving.</p>
      </header>

      <main>
        <section className="panel">
          <TaskForm onSave={handleSave} />
        </section>

        <section className="panel">
          <div className="list-header">
            <h2>Task list</h2>
            {loading && <span className="loading">Loading...</span>}
          </div>
          {error && <div className="app-error">{error}</div>}
          <TaskList tasks={tasks} onStatusChange={handleStatusChange} onDelete={handleDelete} />
        </section>
      </main>
    </div>
  );
}

export default App;
