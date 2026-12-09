import './styles.css';
import { PRIORITIES, SLA_HOURS } from './utils/constants.js';

const statusMessage = document.querySelector('#status-message');

// Step 1 smoke test: proves modules, Vite and the DOM are wired up.
statusMessage.textContent = `Setup OK. Priorities: ${PRIORITIES.join(', ')}. Critical SLA: ${SLA_HOURS.Critical}h`;
