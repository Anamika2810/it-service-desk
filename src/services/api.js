import {
  API_URL,
  PRIORITIES,
  CATEGORIES,
  ENGINEERS,
  MS_PER_HOUR,
} from '../utils/constants.js';

export async function fetchTodos(limit = 10) {
  const response = await fetch(`${API_URL}?_limit=${limit}`);

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export const todosToTickets = (todos, nextId, now = Date.now()) =>
  todos.map(({ id, title, completed }) => {
    const hoursAgo = ((id * 3) % 30) + 1;
    const createdAt = new Date(now - hoursAgo * MS_PER_HOUR).toISOString();

    return {
      id: nextId(),
      sourceId: id,
      title,
      description: title,
      category: CATEGORIES[(id + 1) % CATEGORIES.length],
      priority: PRIORITIES[id % PRIORITIES.length],
      engineer: ENGINEERS[id % ENGINEERS.length],
      status: completed ? 'Resolved' : 'Open',
      createdAt,
      resolvedAt: completed
        ? new Date(new Date(createdAt).getTime() + MS_PER_HOUR).toISOString()
        : null,
    };
  });