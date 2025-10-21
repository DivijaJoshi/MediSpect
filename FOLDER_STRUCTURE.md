# Healthcare Testing UI - Folder Structure

## Project Organization

```
HealthCareTestingUI/
├── __tests__/                    # Test files
│   ├── Compliance.test.js
│   ├── Dashboard.test.js
│   ├── integration.test.js
│   ├── Layout.test.js
│   ├── RequirementsUpload.test.js
│   └── TestGeneration.test.js
├── components/                   # React components
│   ├── Compliance.js            # Compliance tracking component
│   ├── Dashboard.js             # Main dashboard component
│   ├── Integration.js           # Enterprise integration component
│   ├── Layout.js               # App layout wrapper
│   ├── MainApp.js              # Main application component
│   ├── RequirementsUpload.js   # File upload component
│   └── TestGeneration.js       # AI test generation component
├── pages/                       # Next.js pages
│   ├── _app.js                 # App wrapper with global styles
│   ├── _document.js            # Custom document with Font Awesome
│   └── index.js                # Home page
├── styles/                      # CSS stylesheets
│   ├── globals.css             # Global styles and utilities
│   └── professional.css        # Main component styles (shadcn-inspired)
├── .gitignore                  # Git ignore rules
├── FOLDER_STRUCTURE.md         # This file
├── README.md                   # Project documentation
├── jest.config.js              # Jest testing configuration
├── jest.setup.js               # Jest setup file
├── next.config.js              # Next.js configuration
├── package-lock.json           # NPM lock file
└── package.json                # Project dependencies and scripts
```

## Key Files and Their Purpose

### Components (`/components/`)
- **Layout.js**: Provides the sidebar navigation and main layout structure
- **MainApp.js**: Routes between different sections based on active state
- **Dashboard.js**: Displays project metrics, tables, and management features
- **RequirementsUpload.js**: Handles file uploads with drag-and-drop functionality
- **TestGeneration.js**: AI-powered test case generation interface
- **Integration.js**: Enterprise system integration dashboard
- **Compliance.js**: Regulatory compliance tracking and reporting

### Pages (`/pages/`)
- **index.js**: Main entry point that renders the Layout and MainApp
- **_app.js**: Global app wrapper that imports professional.css
- **_document.js**: Custom document that includes Font Awesome CDN

### Styles (`/styles/`)
- **professional.css**: Main stylesheet with shadcn-inspired design system
- **globals.css**: Global styles, CSS variables, and utility classes

### Configuration Files
- **next.config.js**: Next.js configuration with Windows-specific optimizations
- **jest.config.js**: Testing configuration for Jest with jsdom environment
- **package.json**: Dependencies, scripts, and project metadata

## Removed Files (Cleanup)

The following files were removed during cleanup as they were unnecessary or conflicting:

### Removed Standalone Files
- `index.html` - Conflicted with Next.js structure
- `script.js` - Not used in React/Next.js setup
- `styles.css` - Duplicate of professional.css
- `.watchmanconfig` - Not needed for this project

### Removed CSS Files
- `styles/lab-professional.css` - Duplicate content
- `styles/shadcn.css` - Duplicate content  
- `styles/test-generation.css` - Duplicate content

### Removed Build Artifacts
- `.next/` directory - Build cache (regenerated on build)

## Development Workflow

1. **Development**: `npm run dev` - Starts Next.js development server
2. **Testing**: `npm test` - Runs Jest test suite
3. **Building**: `npm run build` - Creates production build
4. **Linting**: `npm run lint` - Runs ESLint

## File Naming Conventions

- **Components**: PascalCase (e.g., `Dashboard.js`)
- **Pages**: lowercase (e.g., `index.js`)
- **Styles**: kebab-case (e.g., `professional.css`)
- **Tests**: Component name + `.test.js` (e.g., `Dashboard.test.js`)

## Import Structure

```javascript
// External libraries
import { useState } from 'react'

// Internal components
import Layout from '../components/Layout'
import MainApp from '../components/MainApp'

// Styles (only in _app.js)
import '../styles/professional.css'
```

This structure ensures a clean, maintainable codebase that follows Next.js best practices while maintaining the healthcare testing UI functionality.