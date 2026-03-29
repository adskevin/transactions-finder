# Transactions Finder

A Next.js application to fetch transactions from an external API, calculate yearly metrics, and submit the final payload for validation.

## Installed stack and dependencies

### Runtime

- `next` `16.2.1`
- `react` `19.2.4`
- `react-dom` `19.2.4`

### Development

- `typescript` `^5`
- `eslint` `^9` + `eslint-config-next` + `eslint-config-prettier`
- `prettier` `^3.8.1`
- `vitest` `^4.1.2` (unit tests)
- `tailwindcss` `^4` + `@tailwindcss/postcss`
- `@types/node`, `@types/react`, `@types/react-dom`

## Prerequisites

- Node.js 20+ (recommended)
- npm

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```bash
API_BASE_URL=<external_api_url>
```

## Running the project

### Development

```bash
npm run dev
```

App available at [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

### Run production build

```bash
npm run start
```

## Quality and tests

### Unit tests

```bash
npm test
```

### Watch mode tests

```bash
npm run test:watch
```

### Lint

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

### Formatting check (without changing files)

```bash
npm run format:check
```

## Main application flow

- `GET /api/transactions`: fetches the task, calculates yearly metrics, and builds the payload.
- `POST /api/transactions/submit`: sends the payload to the external API and normalizes the response as JSON with a treated message + raw message.
