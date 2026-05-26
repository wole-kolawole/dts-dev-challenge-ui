import axios from 'axios';
import type { CreateTaskRequest, Task, TaskStatus } from '../types';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchTasks(): Promise<Task[]> {
  const response = await api.get<Task[]>('/tasks');
  return response.data;
}

export async function createTask(task: CreateTaskRequest): Promise<Task> {
  const response = await api.post<Task>('/tasks', task);
  return response.data;
}

export async function updateTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  const response = await api.patch<Task>(`/tasks/${id}/status`, { status });
  return response.data;
}

export async function deleteTask(id: number): Promise<void> {
  await api.delete(`/tasks/${id}`);
}
