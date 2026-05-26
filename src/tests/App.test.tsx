import { render, screen } from '@testing-library/react';
import { expect, describe, it, vi } from 'vitest';
import App from '../App';

vi.mock('../api/tasks', () => ({
  fetchTasks: async () => [],
}));

describe('App', () => {
  it('renders heading and form', () => {
    render(<App />);
    expect(screen.getByText(/DTS Caseworker Task Manager/i)).toBeDefined();
    expect(screen.getByText(/Create a Task/i)).toBeDefined();
  });
});
