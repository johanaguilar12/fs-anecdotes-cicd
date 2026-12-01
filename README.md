# Full Stack Anecdotes — CI/CD Pipeline

Full-stack Anecdotes application (React 19 + Zustand frontend and Express REST API backend in a single repository) with an automated GitHub Actions CI/CD pipeline for Full Stack Open Part 11 (Exercises 21–22).

## Deployed Application

- Production URL (Render): https://fs-anecdotes-cicd.onrender.com

## Scripts

- `npm install` — Install dependencies
- `npm run dev` — Start Vite frontend dev server
- `npm run build` — Create production frontend bundle in `dist/`
- `npm run start-prod` — Run Express production server (`app.js`)
- `npm run lint` — Run ESLint
- `npm test` — Run Vitest unit and component tests
- `npm run test:e2e` — Run Playwright end-to-end tests
