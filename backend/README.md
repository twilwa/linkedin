# Backend - LinkedIn Outreach Agent API

This directory contains the backend API for the LinkedIn Outreach Agent, built with Node.js, TypeScript, and Express/NestJS.

## Structure

```
backend/
├── src/
│   ├── controllers/    # Request handlers
│   ├── services/       # Business logic
│   ├── models/         # Data models
│   ├── middleware/     # Custom middleware
│   ├── utils/          # Utility functions
│   ├── config/         # Configuration files
│   └── index.ts        # Application entry point
├── prisma/             # Database schema and migrations
├── tests/              # Test files
├── scripts/            # Utility scripts
└── package.json        # Dependencies and scripts
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Run database migrations:
```bash
npm run db:migrate
```

4. Start development server:
```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## API Documentation

API documentation is available at `/api/docs` when running the server. 