# React Frontend for Brain Tumor Detection System

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API running on http://localhost:8000

### Quick Start

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Start Development Server**
```bash
npm start
```

3. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

### Build for Production

```bash
npm run build
```

## Features

### 🖼️ Image Upload
- Drag & drop MRI scan upload
- Support for PNG, JPG, JPEG, TIFF formats
- Real-time file validation
- Image preview functionality
- Maximum file size: 10MB

### 👥 Patient Information
- Patient name, age, and gender
- Optional symptoms description
- Form validation and error handling
- Responsive design

### 🧠 AI Analysis
- Real-time brain tumor detection
- VGG16-based classification
- 4-class prediction:
  - Glioma Tumor
  - Meningioma Tumor 
  - Pituitary Tumor
  - No Tumor
- Confidence scores and probability distribution

### 📊 Results Display
- Detailed analysis results
- Probability visualization
- Color-coded severity indicators
- Patient information summary
- Analysis timestamp and session tracking

### 📄 Report Generation
- AI-generated medical reports
- Professional PDF format
- Downloadable reports
- Comprehensive analysis details

### 🤖 AI Chatbot
- Medical Q&A assistant
- Context-aware responses
- Session-based conversations
- Brain tumor and health information

### 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Modern UI with Tailwind CSS
- Smooth animations with Framer Motion

## Technology Stack

### Core
- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

### File Upload
- **React Dropzone** - Drag & drop upload
- **Axios** - HTTP client

### UI Components
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications
- **Headless UI** - Accessible components

### Charts & Visualization
- **Chart.js** - Data visualization
- **React Chart.js 2** - React wrapper

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Navigation component
│   │   ├── ImageUpload.js      # Image upload component
│   │   ├── PatientForm.js      # Patient information form
│   │   ├── ResultsDisplay.js   # Analysis results display
│   │   └── Chatbot.js          # AI chatbot component
│   ├── pages/
│   │   ├── Home.js             # Main analysis page
│   │   ├── About.js            # About system page
│   │   └── Contact.js          # Contact page
│   ├── services/
│   │   └── api.js              # API service layer
│   ├── App.js                  # Main app component
│   ├── index.js                # App entry point
│   └── index.css               # Global styles
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Component Overview

### ImageUpload Component
- Drag & drop functionality
- File type and size validation
- Image preview with clear option
- Responsive design with visual feedback

### PatientForm Component
- Controlled form inputs
- Real-time validation
- Submit button with loading states
- Grid layout for larger screens

### ResultsDisplay Component
- Animated result cards
- Tumor type information
- Probability distribution charts
- Patient information summary
- Report download functionality

### Chatbot Component
- Floating chat interface
- Real-time messaging
- Session management
- Responsive design

## API Integration

The frontend communicates with the FastAPI backend through:

### Endpoints
- `POST /prediction` - Brain scan analysis
- `GET /report/{filename}` - Report download
- `POST /chat` - AI chatbot
- `GET /health` - Health check

### Error Handling
- Network error detection
- User-friendly error messages
- Automatic retry suggestions
- Loading states during requests

## Styling & Design

### Tailwind CSS
- Utility-first CSS framework
- Custom color palette
- Responsive breakpoints
- Dark mode support ready

### Animations
- Framer Motion for smooth transitions
- Loading spinners
- Page transitions
- Hover effects

### Color Scheme
- Primary: Blue gradient (#3b82f6 to #2563eb)
- Secondary: Green for success (#22c55e)
- Warning: Yellow/orange for caution
- Danger: Red for alerts (#ef4444)

## Performance Optimization

### Image Handling
- Client-side image validation
- Optimized file upload
- Progress indicators
- Error recovery

### State Management
- React hooks for state
- Optimized re-renders
- Efficient API calls
- Session persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:8000
```

## Development

### Hot Reload
The development server supports hot reloading for instant feedback during development.

### Code Structure
- Functional components with hooks
- Modern ES6+ syntax
- Clean separation of concerns
- Reusable utility functions

### Best Practices
- Component-based architecture
- Responsive design patterns
- Accessibility considerations
- Error boundary implementation

## Deployment

### Build Process
```bash
npm run build
```

### Static Hosting
The built files can be deployed to:
- Netlify
- Vercel
- AWS S3 + CloudFront
- GitHub Pages
- Any static hosting service

### Environment Setup
Ensure the API URL is correctly configured for production deployment.

## Contributing

1. Follow React best practices
2. Use Tailwind CSS for styling
3. Add proper error handling
4. Include loading states
5. Maintain responsive design
6. Add appropriate comments

## Support

For technical issues or questions about the frontend:
- Check browser console for errors
- Verify API connectivity
- Review network requests
- Check component props and state