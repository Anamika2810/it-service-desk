import { SLA_HOURS, MS_PER_HOUR, DUE_THRESHOLD_RATIO } from './constants.js';

export function createTicketIdGenerator(lastNumber = 0) {
  let counter = Number(lastNumber) || 0;

  return function nextTicketId() {
    counter += 1;
    return `TKT-${String(counter).padStart(4, '0')}`;
  };
}

export const getLastTicketNumber = (tickets = []) =>
  tickets.reduce((max, { id }) => {
    const num = parseInt(String(id).replace('TKT-', ''), 10);
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 0);

export function getSlaDeadline(createdAt, priority) {
  const hours = SLA_HOURS[priority];
  if (hours === undefined) {
    throw new Error(`Unknown priority: ${priority}`);
  }
  return new Date(createdAt).getTime() + hours * MS_PER_HOUR;
}

export const formatDuration = (ms) => {
  const totalMinutes = Math.floor(Math.abs(ms) / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
};

export function getSlaInfo(ticket, now = Date.now()) {
  const { createdAt, priority, resolvedAt } = ticket;
  const deadline = getSlaDeadline(createdAt, priority);

  if (resolvedAt) {
    const onTime = new Date(resolvedAt).getTime() <= deadline;
    return {
      deadline,
      status: onTime ? 'met' : 'breached',
      label: onTime ? 'Resolved within SLA' : 'Resolved after SLA breach',
    };
  }

  const remainingMs = deadline - now;
  const totalMs = SLA_HOURS[priority] * MS_PER_HOUR;

  if (remainingMs < 0) {
    return { deadline, status: 'breached', label: `Breached by ${formatDuration(remainingMs)}` };
  }
  if (remainingMs <= totalMs * DUE_THRESHOLD_RATIO) {
    return { deadline, status: 'due', label: `Due in ${formatDuration(remainingMs)}` };
  }
  return { deadline, status: 'ok', label: `${formatDuration(remainingMs)} remaining` };
}