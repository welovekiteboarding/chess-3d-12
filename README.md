# chess-3d-12

Initial scaffold for a browser-based 3D chess web app.

## Stack

- React + TypeScript + Vite
- React Router for the landing and game shell routes
- Vitest + Testing Library for tests
- ESLint + Prettier for code quality
- `three`, `@react-three/fiber`, and `@react-three/drei` as the 3D-ready runtime foundation

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the printed local URL in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run test -- --run
npm run preview
npm run format
```

## Routes

- `/` shows the landing page
- `/game` shows the minimal game shell

## Project Structure

```text
public/                Static assets
src/app/               Routing and app shell
src/components/        Reusable UI building blocks
src/pages/             Route-level screens
src/styles/            Global styles and theme tokens
src/test/              Test setup
```
