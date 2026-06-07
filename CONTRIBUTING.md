# Contributing to SocialHub

Thank you for your interest in contributing to SocialHub! This guide will help you get started with development and contributions.

## 🎯 Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🎨 Enhance UI/UX
- ⚡ Optimize performance
- 🔒 Improve security
- ✅ Write tests
- 🌍 Add translations

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- Supabase account
- Code editor (VS Code recommended)

### Setup Development Environment

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/socialhub.git
   cd socialhub
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Add your Supabase credentials
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## 📋 Development Workflow

### Branch Naming Convention

- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/what-changed` - Documentation
- `refactor/what-refactored` - Code refactoring
- `test/what-tested` - Tests
- `chore/what-done` - Maintenance

### Commit Message Format

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Testing
- `chore`: Maintenance

**Examples:**
```bash
feat(posts): add video upload support
fix(auth): resolve login redirect issue
docs(readme): update installation steps
```

## 🏗️ Project Structure

### Adding New Components

1. **Create Component File**
   ```typescript
   // src/components/feature/ComponentName.tsx
   import React from 'react';
   
   interface ComponentNameProps {
     // Define props with TypeScript
   }
   
   export const ComponentName: React.FC<ComponentNameProps> = (props) => {
     return (
       // Component JSX
     );
   };
   ```

2. **Export from Index** (optional)
   ```typescript
   // src/components/feature/index.ts
   export { ComponentName } from './ComponentName';
   ```

### Adding New Pages

1. **Create Page File**
   ```typescript
   // src/pages/PageName.tsx
   import React from 'react';
   
   export const PageName: React.FC = () => {
     return (
       <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
         {/* Page content */}
       </div>
     );
   };
   ```

2. **Add Route**
   ```typescript
   // src/App.tsx
   import { PageName } from './pages/PageName';
   
   // In Routes component
   <Route path="/page-path" element={<PageName />} />
   ```

### Adding New Features

1. **Plan the Feature**
   - Define requirements
   - Design database schema (if needed)
   - Plan component structure
   - Consider UI/UX

2. **Database Changes**
   ```sql
   -- Add to supabase-schema.sql
   CREATE TABLE IF NOT EXISTS feature_table (
     -- Define schema
   );
   ```

3. **Create Components**
   - Follow existing patterns
   - Use TypeScript
   - Add proper types
   - Include error handling

4. **Add Tests** (when implemented)
   ```typescript
   describe('FeatureName', () => {
     it('should work correctly', () => {
       // Test implementation
     });
   });
   ```

## 🎨 Styling Guidelines

### Tailwind CSS

Use Tailwind utility classes:
```tsx
<div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl">
  {/* Content */}
</div>
```

### Dark Mode Support

Always include dark mode variants:
```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  {/* Content */}
</div>
```

### Responsive Design

Mobile-first approach:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Content */}
</div>
```

### Component Styling

Use the `cn()` utility for conditional classes:
```tsx
import { cn } from '../utils/cn';

<div className={cn(
  'base-classes',
  condition && 'conditional-classes',
  variant === 'primary' && 'variant-classes'
)}>
```

## 🔧 Code Standards

### TypeScript

- Use proper types (no `any`)
- Define interfaces for props
- Use type inference when obvious
- Document complex types

```typescript
// Good
interface UserProfile {
  id: string;
  name: string;
  email: string;
}

const user: UserProfile = { ... };

// Avoid
const user: any = { ... };
```

### React Best Practices

1. **Functional Components**
   ```tsx
   export const Component: React.FC<Props> = ({ prop1, prop2 }) => {
     // Component logic
   };
   ```

2. **Hooks**
   ```tsx
   // Group related state
   const [state, setState] = useState(initialValue);
   
   // Use custom hooks for reusability
   const { user, loading } = useAuth();
   ```

3. **Memoization**
   ```tsx
   // Use useMemo for expensive calculations
   const expensiveValue = useMemo(() => 
     computeExpensiveValue(a, b), 
     [a, b]
   );
   
   // Use useCallback for function props
   const handleClick = useCallback(() => {
     doSomething();
   }, [dependency]);
   ```

### File Organization

```
feature/
├── components/
│   ├── FeatureComponent.tsx
│   └── SubComponent.tsx
├── hooks/
│   └── useFeature.ts
├── utils/
│   └── featureHelpers.ts
└── types/
    └── feature.types.ts
```

## 🧪 Testing (When Implemented)

### Unit Tests

```typescript
import { render, screen } from '@testing-library/react';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### Integration Tests

```typescript
it('handles user interaction', async () => {
  render(<Component />);
  const button = screen.getByRole('button');
  fireEvent.click(button);
  await waitFor(() => {
    expect(screen.getByText('Result')).toBeInTheDocument();
  });
});
```

## 🐛 Bug Reports

### Good Bug Report Template

```markdown
**Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- Browser: Chrome 120
- OS: macOS 14
- Version: 1.0.0
```

## 💡 Feature Requests

### Feature Request Template

```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why this feature is needed

**Proposed Solution**
How it could work

**Alternatives Considered**
Other approaches

**Additional Context**
Mockups, examples, etc.
```

## 🔍 Code Review Process

### Before Submitting PR

- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] No console errors
- [ ] Dark mode works
- [ ] Mobile responsive
- [ ] TypeScript types correct
- [ ] Documentation updated
- [ ] No sensitive data in code

### PR Template

```markdown
## Description
What does this PR do?

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How has this been tested?

## Screenshots
If UI changes

## Checklist
- [ ] Code follows guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

## 🚀 Deployment

### Testing Before Deploy

```bash
# Build locally
npm run build

# Preview production build
npm run preview

# Test all features
# Check console for errors
```

### Deployment Checklist

- [ ] All features tested
- [ ] No console errors
- [ ] Environment variables set
- [ ] Database migrations run
- [ ] Performance optimized
- [ ] Security reviewed
- [ ] Documentation updated

## 📚 Resources

### Learning Materials

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Supabase Docs](https://supabase.com/docs)
- [Vite Guide](https://vitejs.dev/guide)

### Tools & Extensions

- VS Code
- React Developer Tools
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- GitHub Copilot (optional)

## 🎯 Priority Areas

### High Priority

- Bug fixes
- Security improvements
- Performance optimization
- Documentation
- Accessibility

### Medium Priority

- New features
- UI improvements
- Code refactoring
- Testing

### Low Priority

- Nice-to-have features
- Experimental ideas
- Advanced optimizations

## 💬 Communication

### Getting Help

1. Check documentation
2. Search existing issues
3. Ask in discussions
4. Create new issue if needed

### Code of Conduct

- Be respectful
- Be constructive
- Help others
- Follow guidelines
- Report issues properly

## 🏆 Recognition

Contributors will be:
- Listed in README
- Credited in release notes
- Mentioned in documentation
- Appreciated in community

## 📝 License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

## ✅ Contributor Checklist

Before your first contribution:

- [ ] Read this guide
- [ ] Set up dev environment
- [ ] Understand code structure
- [ ] Check existing issues
- [ ] Join discussions
- [ ] Make first contribution
- [ ] Celebrate! 🎉

---

Thank you for contributing to SocialHub! Your efforts help make this platform better for everyone.

**Questions?** Open an issue or start a discussion!

**Ready to contribute?** Pick an issue and let's build something amazing together! 🚀
