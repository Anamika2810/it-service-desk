import './styles.css';
import { CATEGORIES, PRIORITIES } from './utils/constants.js';
import {
  createTicketIdGenerator,
  getLastTicketNumber,
  getSlaInfo,
} from './utils/helpers.js';
import { validateTicket } from './modules/validation.js';
import { loadTickets, saveTickets } from './services/storage.js';
import { fetchTodos, todosToTickets } from './services/api.js'; // NEW

const form = document.querySelector('#ticket-form');
const ticketList = document.querySelector('#ticket-list');
const loadButton = document.querySelector('#load-sample'); // NEW
const message = document.querySelector('#message'); // NEW

const tickets = loadTickets();
const nextId = createTicketIdGenerator(getLastTicketNumber(tickets));

// Fill the dropdowns from constants
const fillSelect = (selectId, options) => {
  const select = document.querySelector(selectId);
  options.forEach((value) => {
    select.insertAdjacentHTML('beforeend', `<option value="${value}">${value}</option>`);
  });
};
fillSelect('#category', CATEGORIES);
fillSelect('#priority', PRIORITIES);

// Show or clear error messages
const showErrors = (errors) => {
  form.querySelectorAll('.error').forEach((span) => {
    span.textContent = errors[span.dataset.errorFor] || '';
  });
};

// Draw the ticket list
const renderTickets = () => {
  ticketList.innerHTML = tickets
    .map((ticket) => {
      const { status, label } = getSlaInfo(ticket);
      return `<li>${ticket.id} | ${ticket.category} | ${ticket.priority} | ${status} | ${label}<br />${ticket.title}</li>`;
    })
    .join('');
};

// NEW: load sample tickets from the API
const loadSampleTickets = async () => {
  loadButton.disabled = true;
  message.className = 'message';
  message.textContent = 'Loading sample tickets...';

  try {
    const todos = await fetchTodos(10);
    const alreadyLoaded = new Set(tickets.map(({ sourceId }) => sourceId));
    const newTodos = todos.filter(({ id }) => !alreadyLoaded.has(id));

    tickets.push(...todosToTickets(newTodos, nextId));
    saveTickets(tickets);
    renderTickets();
    message.textContent = `Loaded ${newTodos.length} new sample tickets.`;
  } catch (error) {
    message.className = 'message error';
    message.textContent = `Could not load tickets: ${error.message}`;
  } finally {
    loadButton.disabled = false;
  }
};

loadButton.addEventListener('click', loadSampleTickets); // NEW

// Handle form submit
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = Object.fromEntries(new FormData(form));
  const { isValid, errors } = validateTicket(formData);
  showErrors(errors);
  if (!isValid) return;

  const ticket = {
    id: nextId(),
    ...formData,
    status: 'Open',
    createdAt: new Date().toISOString(),
  };

  tickets.push(ticket);
  saveTickets(tickets);
  renderTickets();
  form.reset();
});

renderTickets();