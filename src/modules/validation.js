import { PRIORITIES, CATEGORIES } from '../utils/constants.js';

export function validateTicket({ title, description, category, priority }) {
  const errors = {};

  if (!title || title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  }
  if (!description || description.trim() === '') {
    errors.description = 'Description is required.';
  }
  if (!CATEGORIES.includes(category)) {
    errors.category = 'Please choose a category.';
  }
  if (!PRIORITIES.includes(priority)) {
    errors.priority = 'Please choose a priority.';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}