import { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { FiZap } from 'react-icons/fi';
import { useAI } from '../../hooks/useAI';

export default function ProfileSummaryForm({ data, onChange, cvData }) {
  const { generateSummary, isLoading } = useAI();
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setError('');
    try {
      const summary = await generateSummary(cvData);
      onChange(summary);
    } catch (err) {
      setError('Gagal generate ringkasan. Pastikan API key sudah diatur.');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Ringkasan Profil</h2>

      <div>
        <Input
          type="textarea"
          label="Ringkasan Profil Profesional"
          value={data}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Tulis ringkasan singkat tentang diri Anda, atau gunakan AI untuk generate otomatis"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {data.length} karakter
          </span>
          <Button
            size="small"
            variant="secondary"
            onClick={handleGenerate}
            disabled={isLoading}
            icon={<FiZap />}
          >
            {isLoading ? 'Memproses...' : 'Generate dengan AI'}
          </Button>
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-500">{error}</p>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">💡 Tips</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Ringkasan sebaiknya 2-3 kalimat</li>
          <li>• Fokus pada keahlian dan pengalaman utama</li>
          <li>• Gunakan AI untuk hasil yang lebih profesional</li>
        </ul>
      </div>
    </div>
  );
}
