import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { FiPlus, FiFolder, FiSettings } from 'react-icons/fi';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-primary mb-4">CVin</h1>
          <p className="text-xl text-gray-600">Bikin CV Sat Set Ga Pake Lama (dibantu AI)</p>
        </div>

        <div className="mb-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <Button
              size="large"
              onClick={() => navigate('/create-cv')}
              icon={<FiPlus size={24} />}
              className="w-full"
            >
              Buat CV Baru
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="secondary"
            onClick={() => navigate('/my-cvs')}
            icon={<FiFolder size={20} />}
          >
            CV Saya
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/settings')}
            icon={<FiSettings size={20} />}
          >
            Pengaturan
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-semibold text-gray-900 mb-2">Cepat &amp; Gampang Banget</h3>
            <p className="text-sm text-gray-600">Cuma butuh 5 klik untuk CV profesional (asli ga bohong)</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Powered</h3>
            <p className="text-sm text-gray-600">Tingkatin deskripsi lo dengan AI</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="font-semibold text-gray-900 mb-2">Template Profesional</h3>
            <p className="text-sm text-gray-600">Pilih template CV semau lo</p>
          </div>
        </div>
      </div>
    </div>
  );
}