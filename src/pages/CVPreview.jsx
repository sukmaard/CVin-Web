import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCV } from '../context/CVContext';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Template1 from '../components/templates/Template1';
import Template2 from '../components/templates/Template2';
import Template3 from '../components/templates/Template3';
import Template4 from '../components/templates/Template4';
import Template5 from '../components/templates/Template5';
import Template6 from '../components/templates/Template6';
import Template7 from '../components/templates/Template7';
import Template8 from '../components/templates/Template8';
import { generatePDF } from '../utils/pdfGenerator';
import { FiEdit, FiDownload, FiLayout, FiSave, FiHome } from 'react-icons/fi';

const templates = {
  template1: Template1,
  template2: Template2,
  template3: Template3,
  template4: Template4,
  template5: Template5,
  template6: Template6,
  template7: Template7,
  template8: Template8,
};

export default function CVPreview() {
  const navigate = useNavigate();
  const { state, dispatch } = useCV();
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [filename, setFilename] = useState('my-cv');
  const [isGenerating, setIsGenerating] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const SelectedTemplate = templates[state.selectedTemplate] || Template1;

  const handleSave = () => {
    const cvData = {
      ...state.currentCV,
      templateId: state.selectedTemplate,
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'SAVE_CV', payload: cvData });
    dispatch({ type: 'SET_CURRENT_CV', payload: cvData });
    setSaveMessage('CV berhasil disimpan!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      await generatePDF('cv-template', filename);
      setIsExportModalOpen(false);
    } catch (error) {
      alert('Gagal generate PDF. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (!state.currentCV) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Tidak ada CV yang dipilih</p>
          <Button onClick={() => navigate('/')}>Kembali ke Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header Actions */}
        <div className="mb-6 flex flex-wrap gap-4 justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Preview CV</h1>
            {saveMessage && <p className="text-green-600 text-sm mt-1">{saveMessage}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="secondary"
              size="small"
              onClick={() => navigate('/')}
              icon={<FiHome />}
            >
              Kembali ke Home
            </Button>
            <Button
              variant="secondary"
              size="small"
              onClick={handleSave}
              icon={<FiSave />}
            >
              Simpan CV
            </Button>
            <Button
              variant="secondary"
              size="small"
              onClick={() => navigate('/create-cv')}
              icon={<FiEdit />}
            >
              Edit
            </Button>
            <Button
              variant="secondary"
              size="small"
              onClick={() => navigate('/templates')}
              icon={<FiLayout />}
            >
              Ganti Template
            </Button>
            <Button
              size="small"
              onClick={() => setIsExportModalOpen(true)}
              icon={<FiDownload />}
            >
              Download PDF
            </Button>
          </div>
        </div>

        {/* CV Preview */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <SelectedTemplate data={state.currentCV.data} />
        </div>
      </div>

      {/* Export Modal */}
      <Modal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        title="Download CV"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setIsExportModalOpen(false)}
              disabled={isGenerating}
            >
              Batal
            </Button>
            <Button onClick={handleDownload} disabled={isGenerating}>
              {isGenerating ? 'Memproses...' : 'Download'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama File
            </label>
            <input
              type="text"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              className="input-field"
              placeholder="my-cv"
            />
            <p className="mt-1 text-sm text-gray-500">.pdf akan ditambahkan otomatis</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
