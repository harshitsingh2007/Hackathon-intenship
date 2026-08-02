# Job Finding Portal (MERN)

Full-stack job discovery and application platform with an Express + MongoDB REST API (`backend/`) and a React + Vite client (`frontend/`).

## Structure

- `backend/` — Auth, Job listings, Applications, Reviews, Statistics, query/salary helpers, and Node unit tests (`GET /api/v1/health`)
- `frontend/` — Job seeker & employer workflows, debounced filtering hooks, formatting/validation utilities, and unit tests

## Running Tests

```bash
cd backend && npm test
cd ../frontend && npm test
```
