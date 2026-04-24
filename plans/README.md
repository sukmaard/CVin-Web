# CVin - Project Planning Documentation

## 📖 Overview

This directory contains comprehensive planning documentation for the **CVin** web application - a responsive CV builder with AI-powered features.

---

## 📁 Documentation Files

### 1. [Architecture Plan](architecture-plan.md)
**Purpose**: High-level system design and technical specifications

**Contents**:
- Technology stack decisions
- Application architecture diagrams
- Project structure and folder organization
- Design system (colors, typography, components)
- Page specifications for all 6 pages
- OpenAI API integration strategy
- LocalStorage data structure
- Responsive design strategy
- PDF generation implementation
- State management with Context API
- Security considerations
- Testing strategy
- Future enhancements

**When to use**: Reference this when you need to understand the overall system design, technical decisions, or implementation patterns.

---

### 2. [Component Hierarchy](component-hierarchy.md)
**Purpose**: Detailed component structure and relationships

**Contents**:
- Component tree visualization
- Data flow diagrams
- State management flow
- Component responsibilities and props
- Custom hooks specifications
- Utility functions
- Responsive behavior guidelines
- Styling strategy with Tailwind CSS
- Event flow examples

**When to use**: Reference this when implementing specific components, understanding data flow, or determining component responsibilities.

---

### 3. [Implementation Guide](implementation-guide.md)
**Purpose**: Step-by-step development instructions

**Contents**:
- Prerequisites and setup
- Phase-by-phase implementation steps
- Code examples for all core files
- Configuration files (Tailwind, Vite, etc.)
- Common components implementation
- Routing setup
- Implementation order
- Testing checklist
- Common issues and solutions
- Resource links

**When to use**: Follow this guide during actual development. It provides concrete code examples and step-by-step instructions.

---

## 🎯 Project Specifications

### Application Name
**CVin** - CV Builder with AI

### Core Features
1. **Multi-step CV Form** (5 steps)
   - Personal Data
   - Education
   - Experience (with AI enhancement)
   - Skills
   - Profile Summary (with AI generation)

2. **Template System**
   - 4 CV templates (2 free, 2 premium)
   - Template preview and selection
   - Real-time CV rendering

3. **AI Integration**
   - OpenAI API for description enhancement
   - Automatic profile summary generation

4. **PDF Export**
   - Generate PDF from CV
   - Download functionality

5. **CV Management**
   - Save multiple CVs
   - Edit existing CVs
   - Delete CVs
   - LocalStorage persistence

6. **Responsive Design**
   - Mobile-first approach
   - Tablet and desktop optimized

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Routing**: React Router v6
- **Styling**: Tailwind CSS 3
- **State Management**: React Context API + useReducer

### Libraries
- **AI**: OpenAI SDK
- **PDF**: jsPDF + html2canvas
- **Icons**: React Icons
- **Utilities**: uuid

### Storage
- **LocalStorage**: Browser-based data persistence

---

## 📊 Project Statistics

- **Total Pages**: 6
- **Total Components**: ~25
- **Custom Hooks**: 3
- **Utility Functions**: 3
- **CV Templates**: 4
- **Form Steps**: 5

---

## 🚀 Quick Start

### For Planning Phase (Current)
1. Read [`architecture-plan.md`](architecture-plan.md) for system overview
2. Review [`component-hierarchy.md`](component-hierarchy.md) for component structure
3. Study [`implementation-guide.md`](implementation-guide.md) for development approach

### For Implementation Phase
1. Follow [`implementation-guide.md`](implementation-guide.md) step-by-step
2. Reference [`architecture-plan.md`](architecture-plan.md) for design decisions
3. Use [`component-hierarchy.md`](component-hierarchy.md) for component details

---

## 📋 Implementation Checklist

### Phase 1: Setup ✅
- [ ] Initialize Vite + React project
- [ ] Install dependencies
- [ ] Configure Tailwind CSS
- [ ] Create folder structure
- [ ] Setup environment variables

### Phase 2: Core Infrastructure ✅
- [ ] Create CVContext for state management
- [ ] Implement custom hooks (useFormWizard, useAI)
- [ ] Create utility functions (OpenAI, validation, PDF)

### Phase 3: Common Components ✅
- [ ] Button component
- [ ] Input component
- [ ] Card component
- [ ] Modal component
- [ ] ProgressBar component

### Phase 4: Pages
- [ ] Home page
- [ ] FormWizard page with all 5 steps
- [ ] TemplateSelection page
- [ ] CVPreview page
- [ ] MyCVs page
- [ ] Settings page

### Phase 5: Templates
- [ ] Template1 (Classic - Free)
- [ ] Template2 (Modern - Free)
- [ ] Template3 (Creative - Premium)
- [ ] Template4 (Professional - Premium)

### Phase 6: Features
- [ ] AI description enhancement
- [ ] AI profile summary generation
- [ ] PDF generation and download
- [ ] LocalStorage CRUD operations

### Phase 7: Polish
- [ ] Responsive design implementation
- [ ] Error handling
- [ ] Loading states
- [ ] Performance optimization

### Phase 8: Testing
- [ ] Manual testing on desktop
- [ ] Manual testing on mobile
- [ ] Cross-browser testing
- [ ] Bug fixes

---

## 🎨 Design Principles

### UX Principles
1. **Maximum 5 clicks to complete CV**
2. **No cognitive overload** - one task per step
3. **Speed focused** - quick CV creation
4. **Responsive** - works on all devices

### UI Principles
1. **Clean & minimal** - white background, ample spacing
2. **Professional** - blue primary color (#4A90E2)
3. **Modern** - rounded corners, subtle shadows
4. **Accessible** - clear labels, good contrast

---

## 📐 Architecture Decisions

### Why React + Vite?
- Fast development with HMR
- Modern build tool
- Excellent developer experience
- Small bundle size

### Why Context API instead of Redux?
- Simpler for this project size
- No external dependencies
- Built into React
- Sufficient for our state needs

### Why LocalStorage instead of Backend?
- Simpler implementation
- No server costs
- Faster development
- User data privacy
- Offline capability

### Why OpenAI API?
- Best-in-class AI capabilities
- Easy integration
- Reliable service
- Good documentation

### Why jsPDF + html2canvas?
- Client-side PDF generation
- No server required
- Good quality output
- Easy to implement

---

## 🔄 Development Workflow

### Recommended Approach
1. **Setup** → Follow implementation guide Phase 1-2
2. **Components** → Build common components first
3. **Pages** → Implement pages one by one
4. **Features** → Add AI and PDF features
5. **Polish** → Responsive design and optimization
6. **Test** → Manual testing and bug fixes

### Git Workflow
```bash
# Feature branch
git checkout -b feature/component-name

# Commit frequently
git commit -m "feat: add Button component"

# Push and create PR
git push origin feature/component-name
```

### Commit Message Convention
- `feat:` - New feature
- `fix:` - Bug fix
- `style:` - Styling changes
- `refactor:` - Code refactoring
- `docs:` - Documentation
- `test:` - Testing

---

## 🎓 Learning Resources

### React
- [React Official Docs](https://react.dev)
- [React Router Tutorial](https://reactrouter.com/en/main/start/tutorial)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/components)

### OpenAI
- [OpenAI API Docs](https://platform.openai.com/docs)
- [OpenAI Cookbook](https://github.com/openai/openai-cookbook)

### PDF Generation
- [jsPDF Documentation](https://github.com/parallax/jsPDF)
- [html2canvas Guide](https://html2canvas.hertzen.com/documentation)

---

## 🐛 Troubleshooting

### Common Issues

**Issue**: Vite not starting
```bash
# Solution
rm -rf node_modules
npm install
npm run dev
```

**Issue**: Tailwind styles not applying
```bash
# Solution: Check tailwind.config.js content paths
# Restart dev server
```

**Issue**: OpenAI API errors
```bash
# Solution: Check .env file
# Verify API key is valid
# Check browser console for details
```

**Issue**: PDF generation fails
```bash
# Solution: Check element ID exists
# Verify html2canvas loaded
# Test with simpler content
```

---

## 📞 Support

### Questions?
- Review the documentation files
- Check implementation guide for code examples
- Refer to architecture plan for design decisions

### Need Help?
- Check troubleshooting section
- Review common issues in implementation guide
- Consult official library documentation

---

## 📈 Future Enhancements

After MVP completion, consider:
1. User authentication and cloud storage
2. More CV templates
3. Export to DOCX format
4. CV sharing functionality
5. Dark mode
6. Multi-language support
7. CV scoring with AI
8. Job description matching
9. Collaboration features
10. Analytics dashboard

---

## ✅ Success Criteria

The project is complete when:
- ✅ All 6 pages are implemented
- ✅ All 5 form steps work correctly
- ✅ AI features work with OpenAI API
- ✅ PDF generation works
- ✅ LocalStorage persists data
- ✅ Responsive on mobile and desktop
- ✅ All CRUD operations work
- ✅ Error handling is implemented
- ✅ Loading states are added
- ✅ Manual testing passes

---

## 📝 Notes

### Important Reminders
- Always test on mobile devices
- Keep components small and focused
- Use semantic HTML
- Follow accessibility guidelines
- Write meaningful commit messages
- Keep API keys secure
- Test error scenarios

### Best Practices
- Mobile-first responsive design
- Component reusability
- Separation of concerns
- Clear naming conventions
- Consistent code style
- Regular commits
- Documentation updates

---

**Project**: CVin - CV Builder with AI  
**Version**: 1.0  
**Last Updated**: 2026-04-09  
**Status**: Planning Complete, Ready for Implementation  
**Author**: Architect Mode

---

## 🎯 Next Steps

Ready to start implementation? Switch to **Code mode** and begin with:

1. Project initialization (Vite + React)
2. Install dependencies
3. Configure Tailwind CSS
4. Create folder structure
5. Implement core infrastructure

Follow the [`implementation-guide.md`](implementation-guide.md) for detailed steps!
