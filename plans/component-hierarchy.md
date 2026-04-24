# CVin - Component Hierarchy & Data Flow

## 🌳 Component Tree Structure

```mermaid
graph TD
    A[App.jsx] --> B[CVProvider Context]
    B --> C[Router]
    C --> D[Home Page]
    C --> E[FormWizard Page]
    C --> F[TemplateSelection Page]
    C --> G[CVPreview Page]
    C --> H[MyCVs Page]
    C --> I[Settings Page]
    
    E --> E1[ProgressBar]
    E --> E2[PersonalDataForm]
    E --> E3[EducationForm]
    E --> E4[ExperienceForm]
    E --> E5[SkillsForm]
    E --> E6[ProfileSummaryForm]
    
    E2 --> J[Input]
    E3 --> J
    E3 --> K[Button - Add Entry]
    E4 --> J
    E4 --> L[Button - AI Enhance]
    E5 --> M[TagInput]
    E6 --> N[Textarea]
    E6 --> O[Button - AI Generate]
    
    F --> P[TemplateCard]
    P --> P1[Template1 Preview]
    P --> P2[Template2 Preview]
    P --> P3[Template3 Preview]
    P --> P4[Template4 Preview]
    
    G --> Q[Selected Template Full]
    G --> R[Button - Edit]
    G --> S[Button - Change Template]
    G --> T[Button - Download]
    T --> U[ExportModal]
    
    H --> V[CVCard]
    V --> W[Button - Edit]
    V --> X[Button - Download]
    V --> Y[Button - Delete]
    Y --> Z[ConfirmModal]
```

## 📊 Data Flow Diagram

```mermaid
graph LR
    A[User Input] --> B[Form Components]
    B --> C[CVContext State]
    C --> D[LocalStorage]
    D --> C
    C --> E[Template Components]
    E --> F[CV Preview]
    F --> G[PDF Generator]
    G --> H[Download]
    
    B --> I[OpenAI API]
    I --> B
```

## 🔄 State Management Flow

```mermaid
stateDiagram-v2
    [*] --> Home
    Home --> CreateCV: Click Buat CV Baru
    Home --> MyCVs: Click CV Saya
    Home --> Settings: Click Pengaturan
    
    CreateCV --> Step1: Start
    Step1 --> Step2: Next
    Step2 --> Step3: Next
    Step3 --> Step4: Next
    Step4 --> Step5: Next
    Step5 --> TemplateSelection: Complete Form
    
    TemplateSelection --> CVPreview: Select Template
    CVPreview --> Export: Click Download
    CVPreview --> TemplateSelection: Change Template
    CVPreview --> CreateCV: Edit
    
    Export --> [*]: Download Complete
    
    MyCVs --> CVPreview: View CV
    MyCVs --> CreateCV: Edit CV
    MyCVs --> [*]: Delete CV
    
    Settings --> Home: Back
```

## 🎯 Component Responsibilities

### Pages

#### 1. Home Page
**Responsibility**: Entry point and navigation hub
- Display logo and app name
- Provide navigation to main features
- Clean, minimal design

**Props**: None
**State**: None (stateless)
**Hooks**: None

---

#### 2. FormWizard Page
**Responsibility**: Multi-step CV data collection
- Manage form steps (1-5)
- Validate input at each step
- Save draft functionality
- Navigate between steps

**Props**: None
**State**: 
- `currentStep` (number)
- `formData` (object)
- `errors` (object)

**Hooks**: 
- `useCV()` - Access global CV state
- `useFormWizard()` - Custom hook for step management
- `useNavigate()` - React Router navigation

**Child Components**:
- [`ProgressBar`](src/components/common/ProgressBar.jsx)
- [`PersonalDataForm`](src/components/forms/PersonalDataForm.jsx)
- [`EducationForm`](src/components/forms/EducationForm.jsx)
- [`ExperienceForm`](src/components/forms/ExperienceForm.jsx)
- [`SkillsForm`](src/components/forms/SkillsForm.jsx)
- [`ProfileSummaryForm`](src/components/forms/ProfileSummaryForm.jsx)

---

#### 3. TemplateSelection Page
**Responsibility**: Display and select CV templates
- Show template previews in grid
- Filter free vs premium
- Navigate to preview with selected template

**Props**: None
**State**: 
- `selectedTemplate` (string)

**Hooks**: 
- `useCV()` - Update selected template in context
- `useNavigate()` - Navigate to preview

**Child Components**:
- [`TemplateCard`](src/components/templates/TemplateCard.jsx)

---

#### 4. CVPreview Page
**Responsibility**: Display full CV with selected template
- Render CV with all data
- Provide edit, change template, download actions
- Responsive preview

**Props**: None
**State**: 
- `isExportModalOpen` (boolean)

**Hooks**: 
- `useCV()` - Get CV data and template
- `useParams()` - Get CV ID from URL
- `useNavigate()` - Navigate to edit

**Child Components**:
- Template components (Template1-4)
- [`Modal`](src/components/common/Modal.jsx) (Export Modal)
- [`Button`](src/components/common/Button.jsx)

---

#### 5. MyCVs Page
**Responsibility**: List and manage saved CVs
- Display all saved CVs
- Edit, download, delete actions
- Empty state when no CVs

**Props**: None
**State**: 
- `cvList` (array)
- `deleteConfirmId` (string | null)

**Hooks**: 
- `useCV()` - Get CV list
- `useLocalStorage()` - Persist CV list
- `useNavigate()` - Navigate to preview/edit

**Child Components**:
- [`Card`](src/components/common/Card.jsx)
- [`Modal`](src/components/common/Modal.jsx) (Delete Confirmation)
- [`Button`](src/components/common/Button.jsx)

---

#### 6. Settings Page
**Responsibility**: User preferences and data management
- Theme settings (future)
- Language settings
- Export/import data
- Clear all data

**Props**: None
**State**: 
- `settings` (object)

**Hooks**: 
- `useLocalStorage()` - Persist settings

---

### Common Components

#### Button
**Responsibility**: Reusable button with variants
**Props**:
- `variant`: 'primary' | 'secondary' | 'danger'
- `size`: 'small' | 'medium' | 'large'
- `onClick`: function
- `disabled`: boolean
- `children`: ReactNode
- `icon`: ReactNode (optional)

---

#### Input
**Responsibility**: Reusable input field
**Props**:
- `type`: 'text' | 'email' | 'tel' | 'textarea'
- `label`: string
- `value`: string
- `onChange`: function
- `error`: string
- `placeholder`: string
- `required`: boolean

---

#### Card
**Responsibility**: Container with shadow and padding
**Props**:
- `children`: ReactNode
- `className`: string
- `onClick`: function (optional)

---

#### Modal
**Responsibility**: Overlay dialog
**Props**:
- `isOpen`: boolean
- `onClose`: function
- `title`: string
- `children`: ReactNode
- `footer`: ReactNode (optional)

---

#### ProgressBar
**Responsibility**: Visual step indicator
**Props**:
- `currentStep`: number
- `totalSteps`: number
- `steps`: array of step names

---

### Form Components

#### PersonalDataForm
**Responsibility**: Collect personal information
**Props**:
- `data`: object
- `onChange`: function
- `errors`: object

**Fields**:
- Full Name (required)
- Email (required, validated)
- Phone (required, validated)
- Address (required)

---

#### EducationForm
**Responsibility**: Collect education history
**Props**:
- `data`: array
- `onChange`: function
- `errors`: object

**Features**:
- Add multiple entries
- Remove entries
- Validate each entry

**Fields per Entry**:
- Institution (required)
- Major (required)
- Year (required)

---

#### ExperienceForm
**Responsibility**: Collect work experience
**Props**:
- `data`: array
- `onChange`: function
- `errors`: object
- `onEnhance`: function (AI)

**Features**:
- Add multiple entries
- Remove entries
- AI enhance description button

**Fields per Entry**:
- Company (required)
- Position (required)
- Description (required)

---

#### SkillsForm
**Responsibility**: Collect skills as tags
**Props**:
- `data`: array
- `onChange`: function

**Features**:
- Add skill tags
- Remove skill tags
- Keyboard support (Enter to add)

---

#### ProfileSummaryForm
**Responsibility**: Collect or generate profile summary
**Props**:
- `data`: string
- `onChange`: function
- `onGenerate`: function (AI)

**Features**:
- Manual text input
- AI generate button
- Character limit indicator

---

### Template Components

#### TemplateCard
**Responsibility**: Display template preview
**Props**:
- `templateId`: string
- `name`: string
- `isPremium`: boolean
- `previewImage`: string
- `onClick`: function

---

#### Template1 (Classic)
**Responsibility**: Render CV in classic style
**Props**:
- `data`: CV data object

**Style**:
- Traditional layout
- Left sidebar for contact
- Right content area
- Blue accents

---

#### Template2 (Modern)
**Responsibility**: Render CV in modern style
**Props**:
- `data`: CV data object

**Style**:
- Clean, minimal
- Top header
- Two-column layout
- Gray accents

---

#### Template3 (Creative - Premium)
**Responsibility**: Render CV in creative style
**Props**:
- `data`: CV data object

**Style**:
- Bold colors
- Unique layout
- Icons for sections
- Eye-catching design

---

#### Template4 (Professional - Premium)
**Responsibility**: Render CV in professional style
**Props**:
- `data`: CV data object

**Style**:
- Executive look
- Serif fonts
- Elegant spacing
- Dark blue theme

---

## 🪝 Custom Hooks

### useFormWizard
**Purpose**: Manage multi-step form navigation

```javascript
function useFormWizard(totalSteps) {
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
  
  return {
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === totalSteps - 1
  };
}
```

---

### useLocalStorage
**Purpose**: Sync state with localStorage

```javascript
function useLocalStorage(key, initialValue) {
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
      const valueToStore = value instanceof Function 
        ? value(storedValue) 
        : value;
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

### useAI
**Purpose**: Handle OpenAI API calls with loading states

```javascript
function useAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const enhanceDescription = async (description) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await openaiService.enhanceDescription(description);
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
      const result = await openaiService.generateProfileSummary(cvData);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };
  
  return {
    enhanceDescription,
    generateSummary,
    isLoading,
    error
  };
}
```

---

## 🔌 Utility Functions

### pdfGenerator.js
**Purpose**: Generate PDF from CV HTML

```javascript
export async function generatePDF(elementId, filename) {
  const element = document.getElementById(elementId);
  
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff'
  });
  
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });
  
  const imgWidth = 210;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  
  let heightLeft = imgHeight;
  let position = 0;
  
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= 297;
  
  while (heightLeft >= 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;
  }
  
  pdf.save(`${filename}.pdf`);
}
```

---

### validation.js
**Purpose**: Form validation utilities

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
    errors
  };
}
```

---

## 📱 Responsive Behavior

### Mobile (< 640px)
- Single column layout
- Full-width buttons
- Stacked form fields
- Bottom navigation
- Hamburger menu
- Template grid: 1 column

### Tablet (640px - 1024px)
- Two-column layout where appropriate
- Larger touch targets
- Template grid: 2 columns
- Side navigation

### Desktop (> 1024px)
- Multi-column layouts
- Hover effects
- Larger preview areas
- Template grid: 2 columns with larger cards
- Top navigation bar

---

## 🎨 Styling Strategy

### Tailwind CSS Classes

**Container**:
```jsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
```

**Button Primary**:
```jsx
<button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors duration-200">
```

**Card**:
```jsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
```

**Input**:
```jsx
<input className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200" />
```

**Grid Layout**:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
```

---

## 🔄 Event Flow Examples

### Creating a New CV

1. User clicks "Buat CV Baru" on Home page
2. Navigate to `/create-cv`
3. Initialize empty CV data in context
4. Show Step 1 (Personal Data)
5. User fills form and clicks "Next"
6. Validate Step 1 data
7. If valid, move to Step 2
8. Repeat for all 5 steps
9. On Step 5 completion, navigate to `/templates`
10. User selects template
11. Navigate to `/preview/new`
12. Render CV with selected template
13. User clicks "Download PDF"
14. Generate PDF and trigger download
15. Save CV to localStorage
16. Show success message

### Enhancing Job Description with AI

1. User types job description in Experience form
2. User clicks "Perbaiki Deskripsi" button
3. Show loading spinner on button
4. Call OpenAI API with description
5. Wait for response
6. Replace description with enhanced version
7. Hide loading spinner
8. Show success indicator

### Deleting a CV

1. User navigates to "CV Saya" page
2. User clicks delete icon on a CV card
3. Show confirmation modal
4. User confirms deletion
5. Remove CV from context state
6. Update localStorage
7. Close modal
8. Show success toast
9. Update CV list display

---

**Document Version**: 1.0  
**Last Updated**: 2026-04-09  
**Author**: Architect Mode
