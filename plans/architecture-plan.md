# CVin - Architecture & Implementation Plan

## 📋 Project Overview

**CVin** is a responsive web application for creating professional CVs with AI-powered features. The application allows users to create, edit, and download CVs using various templates.

### Technology Stack
- **Frontend Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API + useReducer
- **Storage**: LocalStorage
- **PDF Generation**: jsPDF + html2canvas
- **AI Integration**: OpenAI API
- **Icons**: React Icons or Lucide React

---

## 🏗️ Application Architecture

### High-Level Architecture

```mermaid
graph TB
    A[User] --> B[React App]
    B --> C[React Router]
    C --> D[Pages]
    D --> E[Components]
    E --> F[Context/State]
    F --> G[LocalStorage]
    E --> H[OpenAI API]
    E --> I[PDF Generator]
```

### Application Flow

```mermaid
graph LR
    A[Home Page] --> B[Multi-Step Form]
    B --> C[Template Selection]
    C --> D[CV Preview]
    D --> E[Export PDF]
    A --> F[My CVs]
    F --> D
    A --> G[Settings]
```

---

## 📁 Project Structure

```
cvin-web/
├── public/
│   ├── logo.svg
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Card.jsx
│   │   │   └── ProgressBar.jsx
│   │   ├── forms/
│   │   │   ├── PersonalDataForm.jsx
│   │   │   ├── EducationForm.jsx
│   │   │   ├── ExperienceForm.jsx
│   │   │   ├── SkillsForm.jsx
│   │   │   └── ProfileSummaryForm.jsx
│   │   ├── templates/
│   │   │   ├── TemplateCard.jsx
│   │   │   ├── Template1.jsx
│   │   │   ├── Template2.jsx
│   │   │   ├── Template3.jsx
│   │   │   └── Template4.jsx
│   │   └── layout/
│   │       ├── Header.jsx
│   │       └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── FormWizard.jsx
│   │   ├── TemplateSelection.jsx
│   │   ├── CVPreview.jsx
│   │   ├── MyCVs.jsx
│   │   └── Settings.jsx
│   ├── context/
│   │   └── CVContext.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useFormWizard.js
│   │   └── useAI.js
│   ├── utils/
│   │   ├── pdfGenerator.js
│   │   ├── openaiService.js
│   │   └── validation.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🎨 Design System

### Color Palette
```css
Primary: #4A90E2 (Blue - Professional)
Secondary: #E5E7EB (Light Gray)
Background: #FFFFFF (White)
Text Primary: #1F2937 (Dark Gray)
Text Secondary: #6B7280 (Medium Gray)
Success: #10B981 (Green)
Error: #EF4444 (Red)
Warning: #F59E0B (Orange)
```

### Typography
- **Font Family**: Poppins or Inter (Google Fonts)
- **Headings**: 
  - H1: 2.5rem (40px) - Bold
  - H2: 2rem (32px) - SemiBold
  - H3: 1.5rem (24px) - SemiBold
- **Body**: 1rem (16px) - Regular
- **Small**: 0.875rem (14px) - Regular

### Button Styles
- **Primary**: Blue background, white text, rounded-lg, shadow-md
- **Secondary**: White background, blue border, blue text
- **Sizes**: Small (py-2 px-4), Medium (py-3 px-6), Large (py-4 px-8)

### Responsive Breakpoints
```css
Mobile: < 640px
Tablet: 640px - 1024px
Desktop: > 1024px
```

---

## 📄 Page Specifications

### 1. Home Page
**Route**: `/`

**Features**:
- Logo and app name "CVin"
- Large primary button: "Buat CV Baru"
- Secondary buttons: "CV Saya", "Pengaturan"
- Clean, centered layout

**Components**:
- [`Button`](src/components/common/Button.jsx)
- [`Card`](src/components/common/Card.jsx)

---

### 2. Form Wizard Page
**Route**: `/create-cv`

**Features**:
- Multi-step form with progress indicator
- 5 steps: Personal Data, Education, Experience, Skills, Profile Summary
- Navigation: Next, Previous, Save Draft
- Form validation

**State Structure**:
```javascript
{
  personalData: {
    fullName: '',
    email: '',
    phone: '',
    address: ''
  },
  education: [
    {
      institution: '',
      major: '',
      year: ''
    }
  ],
  experience: [
    {
      company: '',
      position: '',
      description: ''
    }
  ],
  skills: ['JavaScript', 'React', 'Node.js'],
  profileSummary: ''
}
```

**Components**:
- [`ProgressBar`](src/components/common/ProgressBar.jsx)
- [`PersonalDataForm`](src/components/forms/PersonalDataForm.jsx)
- [`EducationForm`](src/components/forms/EducationForm.jsx)
- [`ExperienceForm`](src/components/forms/ExperienceForm.jsx)
- [`SkillsForm`](src/components/forms/SkillsForm.jsx)
- [`ProfileSummaryForm`](src/components/forms/ProfileSummaryForm.jsx)

---

### 3. Template Selection Page
**Route**: `/templates`

**Features**:
- Grid layout (2 columns on desktop, 1 on mobile)
- Template preview cards
- Labels: "Free" or "Premium ⭐"
- Click to preview

**Components**:
- [`TemplateCard`](src/components/templates/TemplateCard.jsx)

---

### 4. CV Preview Page
**Route**: `/preview/:cvId`

**Features**:
- Full CV rendering with selected template
- Action buttons: Edit, Change Template, Download PDF
- Responsive layout

**Components**:
- Template components (Template1-4)
- [`Button`](src/components/common/Button.jsx)

---

### 5. My CVs Page
**Route**: `/my-cvs`

**Features**:
- List of saved CVs
- Each CV shows: title, date created, template used
- Actions: Edit, Download, Delete
- Empty state when no CVs

**Components**:
- [`Card`](src/components/common/Card.jsx)
- [`Modal`](src/components/common/Modal.jsx) (for delete confirmation)

---

### 6. Settings Page
**Route**: `/settings`

**Features**:
- User preferences
- Theme settings (future)
- Export/Import data
- Clear all data option

---

## 🔌 API Integration

### OpenAI API Integration

**Purpose**: Enhance job descriptions and generate profile summaries

**Endpoints Used**:
- `POST /v1/chat/completions`

**Implementation**:

```javascript
// utils/openaiService.js
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export async function enhanceDescription(description) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a professional CV writer. Enhance job descriptions to be more professional and impactful."
      },
      {
        role: "user",
        content: `Enhance this job description: ${description}`
      }
    ],
    max_tokens: 200
  });
  
  return response.choices[0].message.content;
}

export async function generateProfileSummary(cvData) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a professional CV writer. Generate compelling profile summaries."
      },
      {
        role: "user",
        content: `Generate a professional profile summary based on: ${JSON.stringify(cvData)}`
      }
    ],
    max_tokens: 150
  });
  
  return response.choices[0].message.content;
}
```

**Environment Variables**:
```env
VITE_OPENAI_API_KEY=your_api_key_here
```

---

## 💾 Data Management

### LocalStorage Structure

```javascript
// Key: 'cvin_cvs'
{
  cvs: [
    {
      id: 'uuid-1',
      title: 'Software Engineer CV',
      createdAt: '2026-04-09T10:00:00Z',
      updatedAt: '2026-04-09T10:30:00Z',
      templateId: 'template1',
      data: {
        personalData: {...},
        education: [...],
        experience: [...],
        skills: [...],
        profileSummary: '...'
      }
    }
  ],
  settings: {
    theme: 'light',
    language: 'id'
  }
}
```

### LocalStorage Utilities

```javascript
// hooks/useLocalStorage.js
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
```

---

## 📱 Responsive Design Strategy

### Mobile-First Approach

**Breakpoint Strategy**:
```css
/* Mobile: Default styles */
.container {
  padding: 1rem;
}

/* Tablet: sm (640px) */
@media (min-width: 640px) {
  .container {
    padding: 1.5rem;
  }
}

/* Desktop: lg (1024px) */
@media (min-width: 1024px) {
  .container {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

### Responsive Components

**Button**:
- Mobile: Full width, medium size
- Desktop: Auto width, large size

**Form**:
- Mobile: Single column, stacked inputs
- Desktop: Two columns where appropriate

**Template Grid**:
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 2 columns with larger cards

**Navigation**:
- Mobile: Bottom navigation or hamburger menu
- Desktop: Top navigation bar

---

## 🎯 PDF Generation Strategy

### Using jsPDF + html2canvas

**Process**:
1. Render CV with selected template in a hidden div
2. Use html2canvas to capture the rendered HTML as image
3. Use jsPDF to create PDF and add the image
4. Download the PDF

**Implementation**:

```javascript
// utils/pdfGenerator.js
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function generatePDF(elementId, filename) {
  const element = document.getElementById(elementId);
  
  // Capture the element as canvas
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false
  });
  
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });
  
  const imgWidth = 210; // A4 width in mm
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  
  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  pdf.save(`${filename}.pdf`);
}
```

---

## 🔄 State Management

### Context API Structure

```javascript
// context/CVContext.jsx
import { createContext, useContext, useReducer } from 'react';

const CVContext = createContext();

const initialState = {
  currentCV: null,
  cvList: [],
  currentStep: 0,
  selectedTemplate: null
};

function cvReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_CV':
      return { ...state, currentCV: action.payload };
    case 'UPDATE_CV_DATA':
      return {
        ...state,
        currentCV: { ...state.currentCV, ...action.payload }
      };
    case 'SAVE_CV':
      return {
        ...state,
        cvList: [...state.cvList, action.payload]
      };
    case 'DELETE_CV':
      return {
        ...state,
        cvList: state.cvList.filter(cv => cv.id !== action.payload)
      };
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'SELECT_TEMPLATE':
      return { ...state, selectedTemplate: action.payload };
    default:
      return state;
  }
}

export function CVProvider({ children }) {
  const [state, dispatch] = useReducer(cvReducer, initialState);
  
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

---

## 🚀 Implementation Phases

### Phase 1: Project Setup & Core Structure
- Initialize Vite + React project
- Install dependencies
- Setup Tailwind CSS
- Create folder structure
- Setup routing

### Phase 2: Basic UI Components
- Create reusable components (Button, Input, Card, Modal)
- Implement Home page
- Setup navigation

### Phase 3: Form Wizard
- Create multi-step form structure
- Implement all 5 form steps
- Add form validation
- Implement progress indicator

### Phase 4: AI Integration
- Setup OpenAI API
- Implement description enhancement
- Implement profile summary generation
- Add loading states

### Phase 5: Templates
- Design 4 CV templates
- Create template selection page
- Implement template rendering

### Phase 6: Preview & Export
- Create CV preview page
- Implement PDF generation
- Add export modal

### Phase 7: Data Management
- Implement localStorage utilities
- Create My CVs page
- Add CRUD operations for CVs

### Phase 8: Polish & Optimization
- Implement responsive design
- Add error handling
- Optimize performance
- Test on multiple devices

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "openai": "^4.20.0",
    "jspdf": "^2.5.1",
    "html2canvas": "^1.4.1",
    "react-icons": "^4.12.0",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32"
  }
}
```

---

## 🔒 Security Considerations

1. **API Key Protection**:
   - Store OpenAI API key in `.env` file
   - Never commit `.env` to version control
   - Consider backend proxy for production

2. **Data Privacy**:
   - All data stored locally in browser
   - No server-side storage
   - User has full control over their data

3. **Input Validation**:
   - Validate all form inputs
   - Sanitize user input before rendering
   - Prevent XSS attacks

---

## 🧪 Testing Strategy

### Manual Testing Checklist
- [ ] All pages load correctly
- [ ] Form validation works
- [ ] Multi-step navigation works
- [ ] AI features work with valid API key
- [ ] PDF generation works
- [ ] LocalStorage saves and retrieves data
- [ ] Responsive design works on mobile
- [ ] All CRUD operations work on My CVs page

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Device Testing
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

---

## 📈 Future Enhancements

1. **User Authentication**: Add login/signup for cloud storage
2. **More Templates**: Expand template library
3. **Export Formats**: Add DOCX, HTML export options
4. **Collaboration**: Share CV with others for feedback
5. **Analytics**: Track which templates are most popular
6. **Internationalization**: Support multiple languages
7. **Dark Mode**: Add theme switching
8. **CV Scoring**: AI-powered CV quality assessment
9. **Job Matching**: Suggest improvements based on job descriptions
10. **Print Optimization**: Better print styles

---

## 🎓 Best Practices

### Code Organization
- Keep components small and focused
- Use custom hooks for reusable logic
- Separate business logic from UI
- Use meaningful variable and function names

### Performance
- Lazy load routes
- Memoize expensive computations
- Optimize images
- Minimize bundle size

### Accessibility
- Use semantic HTML
- Add ARIA labels
- Ensure keyboard navigation
- Maintain color contrast ratios

### Git Workflow
- Use meaningful commit messages
- Create feature branches
- Review code before merging
- Keep commits atomic

---

## 📞 Support & Documentation

### Environment Setup
```bash
# Clone repository
git clone <repository-url>

# Install dependencies
npm install

# Create .env file
echo "VITE_OPENAI_API_KEY=your_key_here" > .env

# Run development server
npm run dev

# Build for production
npm run build
```

### Troubleshooting
- **PDF not generating**: Check if html2canvas loaded correctly
- **AI not working**: Verify OpenAI API key is valid
- **Data not persisting**: Check browser localStorage is enabled
- **Responsive issues**: Test with browser DevTools

---

## ✅ Definition of Done

A feature is considered complete when:
1. Code is written and follows best practices
2. Component is responsive (mobile + desktop)
3. Error handling is implemented
4. Loading states are added
5. Manual testing is completed
6. Code is committed to version control

---

**Document Version**: 1.0  
**Last Updated**: 2026-04-09  
**Author**: Architect Mode
