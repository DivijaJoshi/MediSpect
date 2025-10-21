# Healthcare Testing UI

A comprehensive Next.js application for managing healthcare device testing, compliance tracking, and regulatory requirements. Built with modern React components and professional shadcn-inspired design system.

## 🏥 Overview

Healthcare Testing UI is a professional web application designed for medical device testing teams to manage projects, generate test cases, track compliance, and integrate with enterprise systems. The application focuses on FDA, IEC, and ISO compliance standards for medical device development.

## ✨ Features

### 📊 Dashboard
- **Real-time Metrics**: Track test cases generated, active projects, compliance rates, and total test cases
- **Project Management**: View, edit, and manage healthcare device testing projects
- **Create Projects**: Full project creation with device classification, risk levels, and compliance standards
- **Interactive Tables**: Sortable project tables with filtering capabilities

### 📁 Requirements Upload
- **Drag & Drop Interface**: Upload requirements documents with visual feedback
- **File Management**: Organize and manage uploaded files with status tracking
- **Multi-format Support**: Support for various document formats
- **Batch Processing**: Handle multiple file uploads simultaneously

### 🤖 AI Test Generation
- **Intelligent Test Creation**: AI-powered test case generation from requirements
- **Compliance Integration**: Automatic compliance standard mapping
- **Customizable Settings**: Configure test types, coverage levels, and parameters
- **Export Capabilities**: Export generated tests in multiple formats

### 🔗 Enterprise Integration
- **ALM Tools**: Integration with Jira, Azure DevOps, Polarion
- **Cloud Services**: BigQuery, Firebase connectivity
- **Agent Builder**: Custom integration capabilities
- **Real-time Status**: Live connection monitoring

### 📋 Compliance Tracking
- **Regulatory Standards**: FDA 21 CFR Part 820, IEC 62304, ISO 13485, HIPAA, ISO 14155
- **Compliance Dashboard**: Visual compliance score with detailed breakdowns
- **Audit Reports**: Generate compliance reports and audit trails
- **Progress Monitoring**: Track compliance progress across projects

## 🛠️ Technology Stack

- **Framework**: Next.js 13+ with React 18
- **Styling**: Custom CSS with shadcn design system
- **Icons**: Font Awesome 6.5.1
- **State Management**: React Hooks (useState, useEffect)
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

## 📁 Project Structure

```
HealthCareTestingUI/
├── components/
│   ├── Dashboard.js          # Main dashboard with metrics and projects
│   ├── Layout.js             # App layout with sidebar navigation
│   ├── MainApp.js            # Main app component with section routing
│   ├── RequirementsUpload.js # File upload and management
│   ├── TestGeneration.js     # AI test generation interface
│   ├── Integration.js        # Enterprise integration dashboard
│   └── Compliance.js         # Compliance tracking and reporting
├── pages/
│   └── _app.js              # Next.js app wrapper
├── styles/
│   └── professional.css     # Comprehensive styling system
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd HealthCareTestingUI
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 Design System

### Color Palette
- **Primary**: HSL(221.2, 83.2%, 53.3%) - Professional blue
- **Success**: HSL(142.1, 76.2%, 36.3%) - Healthcare green
- **Warning**: HSL(32.5, 94.6%, 43.7%) - Alert orange
- **Info**: HSL(199.3, 89.1%, 48.4%) - Information blue

### Typography
- **Font Family**: Inter, system fonts
- **Scale**: 0.75rem to 1.875rem
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Buttons**: Primary, outline, ghost variants with hover states
- **Cards**: Elevated containers with subtle shadows
- **Forms**: Consistent input styling with focus states
- **Tables**: Responsive tables with sorting and filtering
- **Modals**: Overlay dialogs with backdrop blur

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Features
- Mobile-first CSS approach
- Collapsible sidebar navigation
- Responsive grid layouts
- Touch-friendly interface elements
- Optimized typography scaling

## 🔧 Component API

### Dashboard Component
```javascript
<Dashboard isActive={boolean} />
```
- **isActive**: Controls component visibility
- **Features**: Metrics display, project table, create project modal

### RequirementsUpload Component
```javascript
<RequirementsUpload isActive={boolean} />
```
- **isActive**: Controls component visibility
- **Features**: File upload, drag & drop, file management

### TestGeneration Component
```javascript
<TestGeneration isActive={boolean} />
```
- **isActive**: Controls component visibility
- **Features**: AI test generation, settings panel, export options

## 🏥 Healthcare Compliance

### Supported Standards
- **FDA 21 CFR Part 820**: Quality System Regulation
- **IEC 62304**: Medical device software lifecycle processes
- **ISO 13485**: Quality management systems for medical devices
- **HIPAA**: Health Insurance Portability and Accountability Act
- **ISO 14155**: Clinical investigation of medical devices

### Device Classifications
- **Class I**: Low risk devices (e.g., bandages, examination gloves)
- **Class II**: Moderate risk devices (e.g., blood glucose monitors, wheelchairs)
- **Class III**: High risk devices (e.g., pacemakers, artificial hearts)

## 🔐 Security Features

- **Input Validation**: Form validation and sanitization
- **XSS Protection**: Proper content escaping
- **ARIA Compliance**: Accessibility attributes
- **Secure File Handling**: Safe file upload processing

## 🧪 Testing Strategy

### Test Types Supported
- **Unit Testing**: Component-level testing
- **Integration Testing**: API and service integration
- **Functional Testing**: User workflow validation
- **Compliance Testing**: Regulatory requirement verification
- **Performance Testing**: Load and stress testing
- **Security Testing**: Vulnerability assessment

## 📊 Performance Optimization

- **Code Splitting**: Dynamic imports for components
- **Image Optimization**: Next.js automatic image optimization
- **CSS Optimization**: Minimal CSS with utility classes
- **Bundle Analysis**: Webpack bundle analyzer integration
- **Caching Strategy**: Browser and CDN caching

## 🌐 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+
- **Mobile Safari**: iOS 14+
- **Chrome Mobile**: Android 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards
- Use ESLint configuration
- Follow React best practices
- Maintain accessibility standards
- Write descriptive commit messages
- Include component documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation wiki

## 🔄 Version History

### v1.0.0 (Current)
- Initial release with core functionality
- Dashboard with project management
- Requirements upload system
- AI test generation interface
- Enterprise integration capabilities
- Compliance tracking dashboard
- Responsive design implementation
- Professional shadcn styling

## 🎯 Roadmap

### Upcoming Features
- **Real-time Collaboration**: Multi-user project editing
- **Advanced Analytics**: Detailed reporting and insights
- **API Integration**: RESTful API for external systems
- **Mobile App**: Native mobile application
- **Advanced AI**: Enhanced test generation algorithms
- **Workflow Automation**: Automated testing pipelines

---

**Built with ❤️ By Divija Joshi**