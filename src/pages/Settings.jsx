import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { FiTrash2, FiDownload, FiUpload } from 'react-icons/fi';

export default function Settings() {
  const navigate = useNavigate();
  const [showClearModal, setShowClearModal] = useState(false);

  const handleClearData = () => {
    localStorage.removeItem('cvin_cvs');
    setShowClearModal(false);
    alert('Semua data telah dihapus');
    navigate('/');
  };

  const handleExportData = () => {
    const data = localStorage.getItem('cvin_cvs');
    if (!data) {
      alert('Tidak ada data untuk diekspor');
      return;
    }

    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cvin-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        localStorage.setItem('cvin_cvs', JSON.stringify(data));
        alert('Data berhasil diimpor');
        window.location.reload();
      } catch (error) {
        alert('File tidak valid');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pengaturan</h1>
          <p className="text-gray-600">Kelola data dan preferensi aplikasi</p>
        </div>

        {/* Data Management */}
        <Card className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Manajemen Data</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium text-gray-900">Ekspor Data</h3>
                <p className="text-sm text-gray-600">Download semua CV Anda sebagai file backup</p>
              </div>
              <Button
                size="small"
                variant="secondary"
                onClick={handleExportData}
                icon={<FiDownload />}
              >
                Ekspor
              </Button>
            </div>

            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium text-gray-900">Impor Data</h3>
                <p className="text-sm text-gray-600">Restore data dari file backup</p>
              </div>
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportData}
                  className="hidden"
                />
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 text-primary border-2 border-primary font-semibold rounded-lg transition-colors">
                  <FiUpload />
                  Impor
                </span>
              </label>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium text-red-600">Hapus Semua Data</h3>
                <p className="text-sm text-gray-600">Hapus semua CV dan pengaturan (tidak dapat dibatalkan)</p>
              </div>
              <Button
                size="small"
                variant="danger"
                onClick={() => setShowClearModal(true)}
                icon={<FiTrash2 />}
              >
                Hapus
              </Button>
            </div>
          </div>
        </Card>

        {/* About */}
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tentang CVin</h2>
          <div className="space-y-2 text-gray-600">
            <p><strong>Versi:</strong> 1.0.0</p>
            <p><strong>Deskripsi:</strong> Aplikasi pembuat CV profesional dengan fitur AI</p>
            <p className="text-sm mt-4">
              CVin membantu Anda membuat CV profesional dengan mudah dan cepat. 
              Dilengkapi dengan AI untuk meningkatkan kualitas konten CV Anda.
            </p>
          </div>
        </Card>

        {/* Back Button */}
        <div className="mt-6">
          <Button variant="secondary" onClick={() => navigate('/')}>
            Kembali ke Home
          </Button>
        </div>
      </div>

      {/* Clear Data Confirmation Modal */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="Hapus Semua Data"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setShowClearModal(false)}
            >
              Batal
            </Button>
            <Button
              variant="danger"
              onClick={handleClearData}
            >
              Ya, Hapus Semua
            </Button>
          </>
        }
      >
        <p className="text-gray-700">
          Apakah Anda yakin ingin menghapus semua data? Semua CV dan pengaturan akan dihapus permanen. 
          Tindakan ini tidak dapat dibatalkan.
        </p>
      </Modal>
    </div>
  );
}
