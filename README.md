# RepairHub — Full-Stack Service Request Tracker

A local full-stack app to create and manage repair tickets.

## Run
- Install Node.js 18 or newer.
- Open the folder containing `package.json` and `server.js` in VS Code.
- Run `npm.cmd start` in PowerShell.
- Visit http://localhost:3000.

No `npm install` is needed; the backend uses built-in Node.js modules only.

## Features
Create, search, filter, update and delete repair tickets; priority and category fields; dashboard statistics; light/dark mode; persistent JSON storage in `data/requests.json`.

## API
- GET `/api/requests`
- POST `/api/requests`
- PATCH `/api/requests/:id` (status)
- DELETE `/api/requests/:id`

This is a learning/demo app. Add authentication and stronger validation before deploying publicly.
