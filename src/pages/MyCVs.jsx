import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCV } from '../context/CVContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { FiEdit, FiDownload, FiTrash2, FiPlus, FiUpload, FiSave } from 'react-icons/fi';
import { exportCVToJSON, importCVFromJSON, importCVFromPDF } from '../utils/pdfGenerator';
import { v4 as uuidv4 } from 'uuid';

export default function MyCVs() {
  const navigate = useNavigate();
  const { state, dispatch } = useCV();
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [importMessage, setImportMessage] = useState('');
  const fileInputRef = useRef(null);

  const handleEdit = (cv) => {
    dispatch({ type: 'SET_CURRENT_CV', payload: cv });
    navigate('/create-cv');
  };

  const handleView = (cv) => {
    dispatch({ type: 'SET_CURRENT_CV', payload: cv });
    dispatch({ type: 'SELECT_TEMPLATE', payload: cv.templateId || 'template1' });
    navigate('/preview');
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_CV', payload: id });
    setDeleteConfirmId(null);
  };

  const handleExportCV = (cv) => {
    exportCVToJSON(cv);
  };

  const handleImportCV = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      let importedData;
      
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        importedData = await importCVFromPDF(file);
      } else {
        importedData = await importCVFromJSON(file);
      }
      
      if (!importedData.data || !importedData.data.personalData) {
        throw new Error('Format CV tidak valid');
      }

      const newCV = {
        ...importedData,
        id: uuidv4(),
        title: `${importedData.title || importedData.data.personalData.fullName} (Imported)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      dispatch({ type: 'SAVE_CV', payload: newCV });
      setImportMessage('CV berhasil diimpor!');
      setTimeout(() => setImportMessage(''), 3000);
    } catch (error) {
      setImportMessage(error.message);
      setTimeout(() => setImportMessage(''), 5000);
    }

    e.target.value = '';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">CV Saya</h1>
            <p className="text-gray-600">Kelola semua CV Anda di sini</p>
            {importMessage && <p className="text-green-600 text-sm mt-1">{importMessage}</p>}
          </div>
          <div className="flex gap-2">
            <input
              type="file"
              accept=".json,.pdf"
              className="hidden"
              ref={fileInputRef}
              onChange={handleImportCV}
            />
            <Button
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
              icon={<FiUpload />}
            >
              Impor CV
            </Button>
            <Button
              onClick={() => navigate('/create-cv')}
              icon={<FiPlus />}
            >
              Buat CV Baru
            </Button>
          </div>
        </div>

        {state.cvList.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Belum Ada CV</h3>
            <p className="text-gray-600 mb-6">Buat CV baru atau impor CV yang sudah ada</p>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
                Impor CV
              </Button>
              <Button onClick={() => navigate('/create-cv')}>
                Buat CV Pertama
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.cvList.map((cv) => (
              <Card key={cv.id} className="flex flex-col">
                <div
                  onClick={() => handleView(cv)}
                  className="cursor-pointer flex-1"
                >
                  <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-6xl">📄</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {cv.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Dibuat: {formatDate(cv.createdAt)}
                  </p>
                  <p className="text-sm text-gray-500">
                    Template: {cv.templateId}
                  </p>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <button
                    onClick={() => handleEdit(cv)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 text-primary hover:bg-blue-50 rounded transition-colors text-xs"
                  >
                    <FiEdit size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleExportCV(cv)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 text-primary hover:bg-blue-50 rounded transition-colors text-xs"
                  >
                    <FiSave size={14} />
                    <span>Ekspor</span>
                  </button>
                  <button
                    onClick={() => handleView(cv)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 text-primary hover:bg-blue-50 rounded transition-colors text-xs"
                  >
                    <FiDownload size={14} />
                    <span>PDF</span>
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(cv.id)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 text-red-500 hover:bg-red-50 rounded transition-colors text-xs"
                  >
                    <FiTrash2 size={14} />
                    <span>Hapus</span>
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        title="Hapus CV"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setDeleteConfirmId(null)}
            >
              Batal
            </Button>
            <Button
              variant="danger"
              onClick={() => handleDelete(deleteConfirmId)}
            >
              Hapus
            </Button>
          </>
        }
      >
        <p className="text-gray-700">
          Apakah Anda yakin ingin menghapus CV ini? Tindakan ini tidak dapat dibatalkan.
        </p>
      </Modal>
    </div>
  );
}