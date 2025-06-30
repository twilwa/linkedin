# Frontend - LinkedIn Outreach Agent Dashboard

This directory contains the React TypeScript frontend for the LinkedIn Outreach Agent.

## Structure

```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── features/       # Feature-specific modules
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API service layer
│   ├── store/          # State management
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Main app component
│   └── index.tsx       # Application entry point
├── public/             # Static assets
├── tests/              # Test files
└── package.json        # Dependencies and scripts
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Start development server:
```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Development

The frontend uses:
- **Vite** for fast development and building
- **React Router** for navigation
- **Tailwind CSS** for styling
- **React Query** for server state management
- **TypeScript** for type safety 