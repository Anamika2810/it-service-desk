# IT Service Desk and Ticket Management System

A browser-based IT service desk built with vanilla JavaScript (ES6 modules) and Vite.
Employees report issues, support engineers manage tickets, and administrators monitor
service performance and SLA deadlines.

> Status: work in progress, built step by step. See the progress checklist below.

## Setup

```bash
npm install        # install dependencies
npm run dev        # start the dev server
npm run build      # create a production build in dist/
npm run preview    # preview the production build
```

Requires Node.js 18 or newer.

## Project structure

```
index.html
package.json
public/assets/
src/
  main.js
  styles.css
  modules/    dashboard, management, validation, reports
  services/   api, storage
  utils/      helpers, constants
```

## SLA rules

| Priority | Maximum resolution time |
|----------|-------------------------|
| Critical | 2 hours                 |
| High     | 8 hours                 |
| Medium   | 24 hours                |
| Low      | 48 hours                |

Resolution rate = (Resolved tickets / Total tickets) x 100.

## API

Sample tasks come from [JSONPlaceholder Todos](https://jsonplaceholder.typicode.com/todos)
and are transformed into simulated support tickets (priority, engineer, creation time, SLA deadline added locally).

## Progress

- [x] Step 1: Project setup (Vite, folder structure, constants)
- [ ] Step 2: Closure-based ticket ID generator + SLA helpers
- [ ] Step 3: Ticket creation form + validation
- [ ] Step 4: Storage service (LocalStorage)
- [ ] Step 5: API service (fetch + transform)
- [ ] Step 6: Ticket list, filters and event delegation
- [ ] Step 7: Assignment, status updates, resolve/reopen, activity history
- [ ] Step 8: SLA monitoring with setInterval + notifications
- [ ] Step 9: Dashboard and analytics
- [ ] Step 10: AI verification report (Tasks A-D) and test cases
- [ ] Step 11: Deployment (Vercel/Netlify), screenshots, architecture diagram

## Architecture diagram

_To be added._

## Test cases

_To be added._

## AI assistance disclosure

_To be added._
