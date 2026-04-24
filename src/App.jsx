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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-cv" element={<FormWizard />} />
          <Route path="/templates" element={<TemplateSelection />} />
          <Route path="/preview" element={<CVPreview />} />
          <Route path="/my-cvs" element={<MyCVs />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Router>
    </CVProvider>
  );
}

export default App;
