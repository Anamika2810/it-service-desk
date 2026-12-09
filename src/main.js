import './styles.css';
import { CATEGORIES, PRIORITIES } from './utils/constants.js';
import { createTicketIdGenerator, getSlaInfo } from './utils/helpers.js';
import { validateTicket } from './modules/validation.js';

const form = document.querySelector('#ticket-form');
const ticketList = document.querySelector('#ticket-list');
const nextId = createTicketIdGenerator();
const tickets = [];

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
  renderTickets();
  form.reset();
});