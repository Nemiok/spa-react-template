# DermAI Frontend

A modern React Single Page Application built with TypeScript, MobX, and Vite.

## Tech Stack

- **React 19.1+** - Modern React with hooks
- **TypeScript 5+** - Strict typing throughout
- **MobX 6+** - State management
- **Vite** - Fast build tool and dev server
- **CSS Modules** - Scoped styling
- **Vitest** - Testing framework
- **ESLint + Prettier** - Code quality and formatting

## Project Structure

```
src/
├── api/          # Network clients, API adapters
├── shared/       # Shared utilities, components, hooks
│   ├── components/  # Reusable UI components
│   ├── hooks/       # Custom React hooks
│   ├── utils/       # Utility functions
│   ├── constants/   # App constants
│   ├── styles/      # Global styles
│   └── test/        # Test setup and utilities
├── pages/        # Page-level components (routed views)
├── stores/       # MobX stores (state management)
└── main.tsx      # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Git hooks are automatically configured and will run on commit

2. **VS Code Setup** (Recommended):
   - Install recommended extensions when prompted
   - Format-on-save is pre-configured in `.vscode/settings.json`
   - ESLint + Prettier integration enabled

3. Start development server:
```bash
npm run dev
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run test` - Run tests
- `npm run test:coverage` - Run tests with coverage
- `npm run type-check` - Type check without emitting

## Code Quality

This project enforces strict code quality standards:

- **TypeScript strict mode** - No `any` types allowed
- **ESLint 9+** - Modern flat config with React, TypeScript, and accessibility rules
- **Prettier** - Consistent code formatting
- **Husky + lint-staged** - Pre-commit hooks with type checking, format checking, and linting
- **Hungarian notation** - Consistent variable and type naming (e.g., `strEmail`, `bIsLoading`, `IUser`)
- **Type-only imports** - Use `import { type IUser }` for type imports
- **No non-null assertions** - Never use `!` operator, use proper type guards
- **SOLID principles** - Clean architecture patterns
- **KISS approach** - Keep it simple and maintainable

## Path Aliases

The following path aliases are configured:

- `@api/*` → `src/api/*`
- `@shared/*` → `src/shared/*`
- `@pages/*` → `src/pages/*`
- `@stores/*` → `src/stores/*`

## Architecture Principles

### SOLID Principles Applied

1. **Single Responsibility** - Each component/store has one clear purpose
2. **Open/Closed** - Components are open for extension, closed for modification
3. **Liskov Substitution** - Components can be replaced with their subtypes
4. **Interface Segregation** - Small, focused interfaces
5. **Dependency Inversion** - Depend on abstractions, not concretions

### KISS (Keep It Simple, Stupid)

- Prefer composition over inheritance
- Use functional components with hooks
- Keep components small and focused
- Avoid premature optimization
- Write self-documenting code

## State Management with MobX

- Stores are strictly typed with TypeScript
- Use `makeAutoObservable` for reactive state
- Keep stores focused on specific domains
- Use computed values for derived state
- Actions for state mutations

## Testing

- **Vitest** - Fast unit testing
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - Additional matchers
- Test files should be co-located with components

## Pre-commit Hooks

The project automatically runs the following checks before each commit:

1. **Type checking** (`npm run type-check`) - Ensures TypeScript compilation
2. **Format checking** (`npm run format:check`) - Verifies code formatting
3. **Linting and auto-formatting** (via `lint-staged`) - Fixes code style issues

If any check fails, the commit will be blocked until issues are resolved.

## Contributing

1. Follow the established code style
2. Write tests for new features
3. Use conventional commit messages
4. Ensure all checks pass before committing
