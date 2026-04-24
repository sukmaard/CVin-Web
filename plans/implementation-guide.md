# CVin - Implementation Quick Start Guide

## 🚀 Getting Started

This guide provides step-by-step instructions for implementing the CVin web application.

---

## 📋 Prerequisites

Before starting, ensure you have:
- Node.js (v18 or higher)
- npm or yarn package manager
- OpenAI API key (get from https://platform.openai.com)
- Code editor (VS Code recommended)
- Git for version control

---

## 🔧 Phase 1: Project Initialization

### Step 1: Create Vite + React Project

```bash
# Create new Vite project with React template
npm create vite@latest cvin-web -- --template react

# Navigate to project directory
cd cvin-web

# Install dependencies
npm install
```

### Step 2: Install Required Dependencies

```bash
# Core dependencies
npm install react-router-dom openai jspdf html2canvas uuid react-icons

# Development dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind CSS
npx tailwindcss init -p
```

### Step 3: Configure Tailwind CSS

Update [`tailwind.config.js`](tailwind.config.js):

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A90E2',
        secondary: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

Update [`src/styles/index.css`](src/styles/index.css):

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply font-sans bg-white text-gray-900;
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors duration-200;
  }
  
  .btn-secondary {
    @apply bg-white hover:bg-gray-50 text-primary border-2 border-primary font-semibold py-3 px-6 rounded-lg transition-colors duration-200;
  }
  
  .input-field {
    @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-200;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200;
  }
}
```

### Step 4: Create Folder Structure

```bash
# Create all necessary directories
mkdir -p src/components/common
mkdir -p src/components/forms
mkdir -p src/components/templates
mkdir -p src/components/layout
mkdir -p src/pages
mkdir -p src/context
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/assets/images
mkdir -p public
```

### Step 5: Setup Environment Variables

Create [`.env`](.env) file in root:

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

Create [`.env.example`](.env.example):

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

Update [`.gitignore`](.gitignore):

```
# Environment variables
.env
.env.local

# Dependencies
node_modules

# Build output
dist

# Editor
.vscode
.idea

# OS
.DS_Store
Thumbs.db
```

---

## 🏗️ Phase 2: Core Infrastructure

### Step 1: Create Context for State Management

Create [`src/context/CVContext.jsx`](src/context/CVContext.jsx):

```javascript
import { createContext, useContext, useReducer, useEffect } from 'react';

const CVContext = createContext();

const initialState = {
  currentCV: null,
  cvList: [],
  currentStep: 0,
  selectedTemplate: 'template1',
};

function cvReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_CV':
      return { ...state, currentCV: action.payload };
    case 'UPDATE_CV_DATA':
      return {
        ...state,
        currentCV: { ...state.currentCV, ...action.payload },
      };
    case 'SAVE_CV':
      const updatedList = [...state.cvList];
      const existingIndex = updatedList.findIndex(cv => cv.id === action.payload.id);
      if (existingIndex >= 0) {
        updatedList[existingIndex] = action.payload;
      } else {
        updatedList.push(action.payload);
      }
      return { ...state, cvList: updatedList };
    case 'DELETE_CV':
      return {
        ...state,
        cvList: state.cvList.filter(cv => cv.id !== action.payload),
      };
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'SELECT_TEMPLATE':
      return { ...state, selectedTemplate: action.payload };
    case 'LOAD_CVS':
      return { ...state, cvList: action.payload };
    default:
      return state;
  }
}

export function CVProvider({ children }) {
  const [state, dispatch] = useReducer(cvReducer, initialState);

  // Load CVs from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('cvin_cvs');
    if (stored) {
      try {
        const cvs = JSON.parse(stored);
        dispatch({ type: 'LOAD_CVS', payload: cvs });
      } catch (error) {
        console.error('Error loading CVs:', error);
      }
    }
  }, []);

  // Save CVs to localStorage whenever cvList changes
  useEffect(() => {
    localStorage.setItem('cvin_cvs', JSON.stringify(state.cvList));
  }, [state.cvList]);

  return (
    <CVContext.Provider value={{ state, dispatch }}>
      {children}
    </CVContext.Provider>
  );
}

export function useCV() {
  const context = useContext(CVContext);
  if (!context) {
    throw new Error('useCV must be used within CVProvider');
  }
  return context;
}
```

### Step 2: Create Custom Hooks

Create [`src/hooks/useFormWizard.js`](src/hooks/useFormWizard.js):

```javascript
import { useState } from 'react';

export function useFormWizard(totalSteps) {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  const reset = () => {
    setCurrentStep(0);
  };

  return {
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    reset,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === totalSteps - 1,
  };
}
```

Create [`src/hooks/useAI.js`](src/hooks/useAI.js):

```javascript
import { useState } from 'react';
import { enhanceDescription, generateProfileSummary } from '../utils/openaiService';

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const enhance = async (description) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await enhanceDescription(description);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const generateSummary = async (cvData) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateProfileSummary(cvData);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    enhance,
    generateSummary,
    isLoading,
    error,
  };
}
```

### Step 3: Create Utility Functions

Create [`src/utils/openaiService.js`](src/utils/openaiService.js):

```javascript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function enhanceDescription(description) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional CV writer. Enhance job descriptions to be more professional, impactful, and achievement-focused. Keep it concise and use bullet points if appropriate.',
        },
        {
          role: 'user',
          content: `Enhance this job description: ${description}`,
        },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to enhance description. Please check your API key.');
  }
}

export async function generateProfileSummary(cvData) {
  try {
    const prompt = `Generate a professional profile summary for a CV based on this information:
    
Name: ${cvData.personalData?.fullName || 'N/A'}
Education: ${cvData.education?.map(e => `${e.major} at ${e.institution}`).join(', ') || 'N/A'}
Experience: ${cvData.experience?.map(e => `${e.position} at ${e.company}`).join(', ') || 'N/A'}
Skills: ${cvData.skills?.join(', ') || 'N/A'}

Create a compelling 2-3 sentence professional summary.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional CV writer. Generate compelling, concise profile summaries that highlight key strengths and career objectives.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate summary. Please check your API key.');
  }
}
```

Create [`src/utils/validation.js`](src/utils/validation.js):

```javascript
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone) {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

export function validateRequired(value) {
  return value && value.trim().length > 0;
}

export function validatePersonalData(data) {
  const errors = {};

  if (!validateRequired(data.fullName)) {
    errors.fullName = 'Nama lengkap wajib diisi';
  }

  if (!validateRequired(data.email)) {
    errors.email = 'Email wajib diisi';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Format email tidak valid';
  }

  if (!validateRequired(data.phone)) {
    errors.phone = 'Nomor HP wajib diisi';
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Format nomor HP tidak valid';
  }

  if (!validateRequired(data.address)) {
    errors.address = 'Alamat wajib diisi';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
```

Create [`src/utils/pdfGenerator.js`](src/utils/pdfGenerator.js):

```javascript
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function generatePDF(elementId, filename = 'cv') {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;

    // Add additional pages if content is longer than one page
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    pdf.save(`${filename}.pdf`);
    return true;
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw new Error('Failed to generate PDF');
  }
}
```

---

## 🎨 Phase 3: Common Components

### Create Button Component

Create [`src/components/common/Button.jsx`](src/components/common/Button.jsx):

```javascript
export default function Button({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  icon,
  type = 'button',
  className = '',
}) {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-primary hover:bg-blue-600 text-white shadow-md',
    secondary: 'bg-white hover:bg-gray-50 text-primary border-2 border-primary',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-md',
  };
  
  const sizeClasses = {
    small: 'py-2 px-4 text-sm',
    medium: 'py-3 px-6 text-base',
    large: 'py-4 px-8 text-lg',
  };
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
```

### Create Input Component

Create [`src/components/common/Input.jsx`](src/components/common/Input.jsx):

```javascript
export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  name,
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-gray-700 font-medium mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={4}
          className={`input-field ${error ? 'border-red-500' : ''}`}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`input-field ${error ? 'border-red-500' : ''}`}
        />
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
```

### Create Card Component

Create [`src/components/common/Card.jsx`](src/components/common/Card.jsx):

```javascript
export default function Card({ children, className = '', onClick }) {
  return (
    <div
      className={`card ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
```

### Create Modal Component

Create [`src/components/common/Modal.jsx`](src/components/common/Modal.jsx):

```javascript
import { useEffect } from 'react';

export default function Modal({ isOpen, onClose, title, children, footer }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6">{children}</div>
        
        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 p-6 border-t">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
```

### Create ProgressBar Component

Create [`src/components/common/ProgressBar.jsx`](src/components/common/ProgressBar.jsx):

```javascript
export default function ProgressBar({ currentStep, totalSteps, steps }) {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between mb-2">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`text-sm font-medium ${
              index <= currentStep ? 'text-primary' : 'text-gray-400'
            }`}
          >
            {step}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div
            key={index}
            className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
              index <= currentStep ? 'bg-primary' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
```

---

## 📄 Phase 4: Pages Setup

### Create Routing

Update [`src/App.jsx`](src/App.jsx):

```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CVProvider } from './context/CVContext';
import Home from './pages/Home';
import FormWizard from './pages/FormWizard';
import TemplateSelection from './pages/TemplateSelection';
import CVPreview from './pages/CVPreview';
import MyCVs from './pages/MyCVs';
import Settings from './pages/Settings';

function App() {
  return (
    <CVProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-cv" element={<FormWizard />} />
            <Route path="/templates" element={<TemplateSelection />} />
            <Route path="/preview/:cvId" element={<CVPreview />} />
            <Route path="/my-cvs" element={<MyCVs />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </Router>
    </CVProvider>
  );
}

export default App;
```

---

## 📝 Implementation Order

Follow this order for efficient development:

1. ✅ **Setup** (Phase 1-2): Project initialization, dependencies, core infrastructure
2. ✅ **Common Components** (Phase 3): Button, Input, Card, Modal, ProgressBar
3. 🔄 **Home Page**: Simple landing page with navigation
4. 🔄 **Form Components**: All 5 form steps
5. 🔄 **Form Wizard Page**: Integrate form components with wizard logic
6. 🔄 **AI Integration**: Connect OpenAI API to forms
7. 🔄 **Templates**: Design and implement 4 CV templates
8. 🔄 **Template Selection Page**: Grid layout with template cards
9. 🔄 **CV Preview Page**: Render CV with selected template
10. 🔄 **PDF Generation**: Implement download functionality
11. 🔄 **My CVs Page**: List and manage saved CVs
12. 🔄 **Settings Page**: User preferences
13. 🔄 **Responsive Design**: Mobile optimization
14. 🔄 **Testing & Polish**: Bug fixes, performance optimization

---

## 🧪 Testing Checklist

After implementation, test:

- [ ] All routes navigate correctly
- [ ] Form validation works on all steps
- [ ] Multi-step wizard navigation (next/prev)
- [ ] AI enhancement with valid API key
- [ ] AI generation with valid API key
- [ ] Template selection and preview
- [ ] PDF generation and download
- [ ] Save CV to localStorage
- [ ] Load CVs from localStorage
- [ ] Edit existing CV
- [ ] Delete CV with confirmation
- [ ] Responsive design on mobile (375px)
- [ ] Responsive design on tablet (768px)
- [ ] Responsive design on desktop (1920px)
- [ ] Error handling for API failures
- [ ] Loading states for async operations

---

## 🐛 Common Issues & Solutions

### Issue: OpenAI API not working
**Solution**: 
- Check API key in `.env` file
- Verify API key is valid on OpenAI platform
- Check browser console for errors
- Ensure `dangerouslyAllowBrowser: true` is set

### Issue: PDF not generating
**Solution**:
- Check if element ID exists
- Verify html2canvas loaded correctly
- Check browser console for errors
- Test with simpler content first

### Issue: LocalStorage not persisting
**Solution**:
- Check browser localStorage is enabled
- Verify JSON.stringify/parse works
- Check for quota exceeded errors
- Clear localStorage and try again

### Issue: Responsive design broken
**Solution**:
- Check Tailwind breakpoints
- Use browser DevTools responsive mode
- Verify mobile-first approach
- Test on actual devices

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [jsPDF Documentation](https://github.com/parallax/jsPDF)
- [html2canvas Documentation](https://html2canvas.hertzen.com)

---

**Document Version**: 1.0  
**Last Updated**: 2026-04-09  
**Author**: Architect Mode
