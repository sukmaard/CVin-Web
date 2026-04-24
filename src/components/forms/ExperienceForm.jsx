import { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { FiPlus, FiTrash2, FiZap, FiBriefcase, FiUsers } from 'react-icons/fi';
import { useAI } from '../../hooks/useAI';

export default function ExperienceForm({ data, onChange }) {
  const { enhance, isLoading } = useAI();
  const [enhancingIndex, setEnhancingIndex] = useState(null);
  const [experienceType, setExperienceType] = useState('work'); // 'work' or 'organization'

  const toggleExperienceType = (type) => {
    setExperienceType(type);
    onChange([{ company: '', position: '', description: '', startDate: '', endDate: '' }]);
  };

  const labels = experienceType === 'work' 
    ? { title: 'Pengalaman Kerja', name: 'Nama Perusahaan', position: 'Posisi', desc: 'Deskripsi Pekerjaan' }
    : { title: 'Pengalaman Organisasi', name: 'Nama Organisasi', position: 'Jabatan', desc: 'Deskripsi Kegiatan' };

  const handleAdd = () => {
    onChange([...data, { company: '', position: '', description: '' }]);
  };

  const handleRemove = (index) => {
    const newData = data.filter((_, i) => i !== index);
    onChange(newData);
  };

  const handleChange = (index, field, value) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    onChange(newData);
  };

  const handleEnhance = async (index) => {
    const description = data[index].description;
    if (!description.trim()) {
      alert('Silakan isi deskripsi terlebih dahulu');
      return;
    }

    setEnhancingIndex(index);
    try {
      const enhanced = await enhance(description);
      handleChange(index, 'description', enhanced);
    } catch (error) {
      alert('Gagal meningkatkan deskripsi. Pastikan API key sudah diatur.');
    } finally {
      setEnhancingIndex(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">{labels.title}</h2>
        <Button
          size="small"
          onClick={handleAdd}
          icon={<FiPlus />}
        >
          Tambah
        </Button>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => toggleExperienceType('work')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
            experienceType === 'work'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          }`}
        >
          <FiBriefcase size={18} />
          Pengalaman Kerja
        </button>
        <button
          onClick={() => toggleExperienceType('organization')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
            experienceType === 'organization'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          }`}
        >
          <FiUsers size={18} />
          Pengalaman Organisasi
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>Belum ada data {labels.title.toLowerCase()}. Klik tombol "Tambah" untuk menambahkan.</p>
        </div>
      )}

      {data.map((item, index) => (
        <div key={index} className="p-6 border border-gray-200 rounded-lg space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">{labels.title} {index + 1}</h3>
            {data.length > 1 && (
              <button
                onClick={() => handleRemove(index)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 />
              </button>
            )}
          </div>

          <Input
            label={labels.name}
            value={item.company}
            onChange={(e) => handleChange(index, 'company', e.target.value)}
            placeholder={experienceType === 'work' ? 'Contoh: PT. Teknologi Indonesia' : 'Contoh: Himpunan Mahasiswa Informatika'}
            required
          />

          <Input
            label={labels.position}
            value={item.position}
            onChange={(e) => handleChange(index, 'position', e.target.value)}
            placeholder={experienceType === 'work' ? 'Contoh: Software Engineer' : 'Contoh: Ketua Umum'}
            required
          />

          <div>
            <Input
              type="textarea"
              label={labels.desc}
              value={item.description}
              onChange={(e) => handleChange(index, 'description', e.target.value)}
              placeholder={experienceType === 'work' ? 'Jelaskan tanggung jawab dan pencapaian Anda' : 'Jelaskan kegiatan dan kontribusi Anda'}
              required
            />
            <Button
              size="small"
              variant="secondary"
              onClick={() => handleEnhance(index)}
              disabled={isLoading && enhancingIndex === index}
              icon={<FiZap />}
              className="mt-2"
            >
              {isLoading && enhancingIndex === index ? 'Memproses...' : 'Perbaiki dengan AI'}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
