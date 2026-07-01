# AGENTS.md

## Quick Start Commands

### Installation
```bash
pnpm install
```

### Development Servers
- **Web Gateway**: `cd packages/web-gateway && pnpm dev` (port 3003)
- **Store-Ores**: `cd packages/store-ores && pnpm dev`
- **Web**: `cd packages/web && pnpm dev`
- **Mobile**: `cd packages/mobile && pnpm start`

### Building & Deploying
- **Web Gateway**: `cd packages/web-gateway && pnpm build`
- **Web**: `cd packages/web && pnpm build`
- **Preview Build**: `pnpm serve` (preview production build)

### Testing & Quality
- **Lint All**: `cd packages/web && pnpm lint`
- **Lint Mobile**: `cd packages/mobile && pnpm lint`
- **Run Single Test**: `cd packages/mobile && pnpm test -- --testNamePattern=<test-name>`
- **Run All Tests**: `cd packages/mobile && pnpm test`

## Development Commands

### Code Quality
```bash
# Pre-commit hook automatically runs lint-staged
pnpm lint  # Run ESLint on all TypeScript files
```

### Watch Mode
```bash
cd packages/web && pnpm watch
cd packages/mobile && pnpm test -- --watch
```

## Code Style Guidelines

### Formatting (Prettier)
- **Single Quotes**: `true`
- **Semicolons**: `true`
- **Tab Width**: 2 spaces
- **Print Width**: 120 characters
- **Arrow Functions**: Always use parens: `arrowParens: "always"`
- **Trailing Comma**: `es5`
- **JSX Quote Style**: Single quotes
- **JSX Closing Tag**: New line (false)

### Naming Conventions
- **Files/Folders**: Lowercase with hyphens: `my-component.tsx`, `user-profile/`
- **Components**: PascalCase: `UserProfile.tsx`, `UserManagement/`
- **Functions/Variables**: camelCase: `getUserData()`, `userData`
- **Constants**: UPPER_SNAKE_CASE: `API_BASE_URL`
- **Interfaces/Types**: PascalCase: `UserResponse`, `IProfile`
- **Files**: kebab-case extension: `.tsx`, `.ts`, `.css`

### Import Organization
1. **External Dependencies**: `react`, `react-dom`, `antd`, `mobx-*`
2. **Internal Dependencies**: Relative paths starting with `@/` or `src/`
3. **Styles**: Import CSS files last
4. **Types**: Import types first from their source files

### TypeScript Strict Mode
- Enable all strict type checking options
- Use interfaces for public APIs, types for internal types
- Avoid `any` types, use `unknown` when appropriate
- Use optional chaining and nullish coalescing: `?.`, `??`
- Never use `@ts-ignore` or `@ts-expect-error` without context

### MobX Best Practices
```typescript
// Use observer for components
export const MyComponent = observer(() => {
  // Access stores with useStores()
  const { uiStore, sessionStore } = useStores();
  return <div>{uiStore.isLoading}</div>;
});

// Use constructor with makeAutoObservable for reactive data
class MyStore {
  data: any[] = [];
  isLoading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  // State changes are automatically actions
  updateData(newData: any[]) {
    this.data = newData;
  }

  // Use async actions with try-catch
  async fetchData() {
    try {
      this.isLoading = true;
      const response = await api.getData();
      this.data = response;
    } catch (error) {
      console.error('Error:', error);
    } finally {
      this.isLoading = false;
    }
  }
}
```

### Validation & Error Handling
```typescript
// Prefer Zod for type-safe validation
const UserSchema = z.object({
  id: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
});

type User = z.infer<typeof UserSchema>;

// Always wrap async calls in try-catch
async function fetchData() {
  try {
    const response = await api.getData();
    return response.data;
  } catch (error) {
    // Log error with context
    console.error('Failed to fetch data:', error);
    // Show user-friendly error message
    message.error('Unable to load data');
    return null;
  }
}
```

### UI & Layout Management
1. **Z-index**: Always use centralized Z-index constants from `packages/core/src/theme/constants.ts`.
2. **Spacing**: Use Tailwind spacing utilities (p-2, m-4).
3. **Responsive Design**: Mobile-first approach using Tailwind's sm:, md:, lg: prefixes.

### Component Structure
```typescript
// Separate imports
import { observer } from 'mobx-react';
import { useState, useEffect } from 'react';

// Component definition
export const MyComponent = observer((props: IProps) => {
  // Hooks
  const [state, setState] = useState();

  // Effects
  useEffect(() => {
    // side effects
  }, []);

  // Handlers
  const handleClick = () => {};

  // Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
});

// Types definition
interface IProps {
  // props
}

// Default export
export default MyComponent;
```

## Architecture & Structure

### Monorepo Organization
```
seller/
├── packages/
│   ├── core/           # Shared logic, APIs, models
│   ├── web-gateway/     # Main web application
│   ├── web/            # Alternative web app
│   ├── store-ores/     # E-commerce store
│   ├── mobile/         # React Native mobile app
│   └── react-vrm-ws-connector/ # WebSocket connector
└── package.json        # Root configuration
```

### Module Structure
```
src/modules/
├── {module-name}/
│   ├── components/     # Reusable components
│   ├── containers/     # Presentational + container separation
│   ├── screens/        # Page-level components
│   └── routes.tsx      # Route definitions
```

### State Management
- **MobX**: Primary state management for web applications
- **useStores()**: Hook to access stores
- **Local State**: React hooks (useState, useReducer)
- **Context**: For shared data across components

### API Layer
- Use `core` package for shared API calls
- Create module-specific API files in `src/server-api/api/`
- Use axios for HTTP requests
- Implement proper error handling and loading states

## Best Practices

### Performance
1. **Lazy Load Routes**: Use React.lazy() and Suspense for route splitting
2. **Memoize Components**: Use React.memo() for expensive components
3. **Optimize Renders**: Use useCallback and useMemo properly
4. **Avoid Re-renders**: Use observer and React.memo
5. **Code Splitting**: Split large components into smaller modules
6. **Image Optimization**: Use appropriate image formats and dimensions

### Code Quality
1. **Pre-commit Hooks**: Run `pnpm lint` before committing
2. **Type Safety**: Leverage TypeScript strict mode
3. **Error Boundaries**: Wrap components in error boundaries
4. **Accessibility**: Use semantic HTML and proper ARIA labels
5. **Responsive Design**: Use Tailwind CSS for responsive layouts

### Security
1. **Input Validation**: Validate all user inputs with class-validator
2. **Authentication**: Check auth status before accessing protected routes
3. **Environment Variables**: Never hardcode secrets, use .env files
4. **XSS Protection**: Use proper escaping for user-generated content

### Testing
1. **Unit Tests**: Test pure functions and utilities
2. **Component Tests**: Test component behavior with testing-library
3. **Integration Tests**: Test component interactions with stores
4. **Snapshot Tests**: Test UI changes for component variations

## Optimization Guidelines

### Bundle Optimization
1. **Split Routes**: Implement route-based code splitting
2. **Tree Shake Dependencies**: Remove unused packages
3. **Dynamic Imports**: Import modules only when needed
4. **Vendor Chunks**: Separate third-party libraries into chunks
5. **Minify Assets**: Use production builds for optimization

### Rendering Optimization
1. **Lazy Loading**: Implement React.lazy() for all route components
2. **Skeleton Loading**: Show skeleton screens while data loads
3. **Suspense Boundaries**: Wrap lazy-loaded components with Suspense
4. **Debounce Input**: Use debounce for search inputs
5. **Virtual Scroll**: Implement virtual scrolling for long lists

### CSS Optimization
1. **Tree Shaking**: Import only needed Tailwind utilities
2. **Critical CSS**: Inline critical CSS in head
3. **Dynamic CSS**: Use styled-components for component-specific styles
4. **No Duplicate Styles**: Avoid redundant CSS classes

### Store Optimization
1. **Lazy Initialize**: Initialize stores asynchronously
2. **Selective Updates**: Update only necessary store properties
3. **Memoize Calculations**: Use computed values properly
4. **Optimize Persisted Data**: Only persist necessary fields

## Branch Naming Convention

```
dev/{version}/{platform}/{type}/{task-name}

Example:
dev/1.0.0/web/feature/login
dev/1.0.0/mobile/fix_bug/auth-issue
dev/2.0.0/web/refactor/store-pattern
```

Where:
- `version`: Current version number (e.g., 1.0.0)
- `platform`: 'web' or 'mobile'
- `type`: 'feature', 'fix_bug', or 'refactor'
- `task-name`: Descriptive name of the task