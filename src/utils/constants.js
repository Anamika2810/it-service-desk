// Central place for fixed values used across the app.

export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const CATEGORIES = ['Network', 'Software', 'Hardware', 'Account Access'];

export const STATUSES = ['Open', 'In Progress', 'Resolved', 'Reopened'];

export const ENGINEERS = ['Aarav Sharma', 'Priya Nair', 'Rohan Mehta', 'Sneha Iyer'];

// Simulated SLA business rules: maximum resolution time in HOURS per priority.
export const SLA_HOURS = {
  Critical: 2,
  High: 8,
  Medium: 24,
  Low: 48,
};

export const MS_PER_HOUR = 60 * 60 * 1000;

export const API_URL = 'https://jsonplaceholder.typicode.com/todos';

export const STORAGE_KEY = 'itServiceDesk.tickets';

// A ticket is "due" when this fraction (or less) of its SLA time is left.
export const DUE_THRESHOLD_RATIO = 0.25;
