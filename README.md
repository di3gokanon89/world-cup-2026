# World Cup 2026 Frontend

Professional Angular 17 frontend for the World Cup 2026 application.

## 🏗️ Architecture

Modern Angular 17 application with:
- **Standalone components** - No NgModules needed
- **Lazy loading** - Optimal performance with route-based code splitting
- **Feature-based structure** - Organized by feature, not by type
- **Type-safe models** - TypeScript interfaces for all data
- **HTTP interceptors** - Centralized HTTP request/response handling
- **TailwindCSS** - Modern, responsive utility-first CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm start
```

The application will be available at `http://localhost:4200`

### Build for Production
```bash
npm run build -- --configuration production
```

## 📁 Project Structure

```
src/
├── app/
│   ├── core/              # Core functionality (guards, interceptors)
│   ├── shared/            # Shared code across features
│   │   ├── components/    # Reusable UI components
│   │   ├── services/      # Angular services
│   │   ├── interceptors/  # HTTP interceptors
│   │   └── models/        # TypeScript interfaces
│   └── features/          # Feature modules (lazy loaded)
│       ├── home/          # Home page
│       ├── teams/         # Teams listing
│       ├── team-detail/   # Team details
│       ├── matches/       # Matches listing
│       ├── match-detail/  # Match details
│       ├── standings/     # Group standings
│       └── stadiums/      # Stadiums listing
├── assets/                # Static assets
└── environments/          # Environment configurations
```

## 🎨 Features

### Pages
- **Home**: Tournament overview and quick links
- **Teams**: View all participating teams
- **Team Detail**: Detailed team information with squad
- **Matches**: Match schedule and results
- **Match Detail**: Detailed match information
- **Standings**: Group standings with sorting
- **Stadiums**: Venue information

### UI Components
- **Header**: Navigation with mobile responsive menu
- **Footer**: Footer with links and social media
- **Team Card**: Team display card
- **Match Card**: Match display card
- **Stadium Card**: Stadium display card
- **Standings Table**: Group standings table

## 🔧 Configuration

### Environment Files
- `environment.ts` - Development configuration
- `environment.prod.ts` - Production configuration

### API Configuration
Update `apiUrl` in environment files:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1'
};
```

## 🎯 Best Practices

### Component Design
- Use standalone components
- Implement OnPush change detection
- Keep components small and focused
- Use input/output for communication
- Implement proper error handling

### Performance
- Lazy load feature modules
- Use trackBy in ngFor loops
- Implement virtual scrolling for large lists
- Optimize bundle size with tree-shaking
- Use async pipes where appropriate

### Code Organization
- Feature-based structure
- Shared code in shared folder
- Core functionality in core folder
- Separate concerns (presentation, logic, data)

### TypeScript
- Use strict mode
- Define interfaces for all data models
- Avoid 'any' type
- Use type guards
- Implement proper typing

## 🧪 Testing

Run unit tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

Generate coverage report:
```bash
npm test -- --code-coverage
```

## 🚢 Deployment

### Build for Production
```bash
npm run build -- --configuration production
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build
```bash
npm install -g http-server
http-server dist/world-cup-2026-frontend
```

## 🔒 Security

- HTTP interceptors for request/response handling
- Token-based authentication support
- XSS prevention with Angular's built-in protections
- Content Security Policy ready
- Environment-based API configuration

## 📊 Performance Optimization

### Bundle Size
- Lazy loading of feature modules
- Tree-shaking with Angular CLI
- OnPush change detection
- AOT compilation in production

### Runtime Performance
- Virtual scrolling for large lists
- TrackBy in ngFor loops
- Async pipes for observables
- Debouncing user inputs
- Image lazy loading

## 🎨 Styling

### TailwindCSS
- Utility-first CSS framework
- Responsive design utilities
- Custom theme colors
- Dark mode support (ready)

### SCSS
- Global styles in `styles.scss`
- Component-specific styles
- Custom scrollbar styling
- Font integration (Inter)

## 🐛 Troubleshooting

### npm install fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
Change port in `angular.json` or use:
```bash
npm start -- --port 4300
```

### Build errors
Check TypeScript version compatibility:
```bash
npm list typescript
```

## 📝 Development Guidelines

1. Use standalone components
2. Implement proper error handling
3. Write TypeScript interfaces for all data
4. Use RxJS for async operations
5. Implement loading states
6. Add proper user feedback
7. Follow Angular style guide
8. Write unit tests for components
9. Use environment variables for configuration
10. Keep components small and focused

## 🔗 API Integration

The frontend communicates with the backend via REST API. All API calls are centralized in the `ApiService`.

### Example Usage
```typescript
import { ApiService } from './shared/services/api.service';

constructor(private apiService: ApiService) {}

loadTeams(): void {
  this.apiService.getTeams().subscribe({
    next: (response) => {
      this.teams = response.data;
    },
    error: (err) => {
      console.error('Error loading teams:', err);
    }
  });
}
```
