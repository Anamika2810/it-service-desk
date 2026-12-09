import './styles.css';
import { createTicketIdGenerator, getSlaInfo } from './utils/helpers.js';

const app = document.querySelector('#app');
const nextId = createTicketIdGenerator();
const hoursAgo = (h) => new Date(Date.now() - h * 3600000).toISOString();

const samples = [
  { priority: 'High', createdAt: hoursAgo(5) },
  { priority: 'Critical', createdAt: hoursAgo(2.5) },
  { priority: 'Low', createdAt: hoursAgo(1) },
];

app.innerHTML = `
  <h2>Step 2 demo</h2>
  <ul>
    ${samples
      .map((ticket) => {
        const { status, label } = getSlaInfo(ticket);
        return `<li>${nextId()} | ${ticket.priority} | ${status} | ${label}</li>`;
      })
      .join('')}
  </ul>
`;