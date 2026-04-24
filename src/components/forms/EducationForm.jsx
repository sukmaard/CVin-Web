import Input from '../common/Input';
import Button from '../common/Button';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

export default function EducationForm({ data, onChange }) {
  const handleAdd = () => {
    onChange([...data, { institution: '', major: '', year: '' }]);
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Pendidikan</h2>
        <Button
          size="small"
          onClick={handleAdd}
          icon={<FiPlus />}
        >
          Tambah
        </Button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>Belum ada data pendidikan. Klik tombol "Tambah" untuk menambahkan.</p>
        </div>
      )}

      {data.map((item, index) => (
        <div key={index} className="p-6 border border-gray-200 rounded-lg space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Pendidikan {index + 1}</h3>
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
            label="Sekolah / Universitas"
            value={item.institution}
            onChange={(e) => handleChange(index, 'institution', e.target.value)}
            placeholder="Contoh: Universitas Indonesia"
            required
          />

          <Input
            label="Jurusan"
            value={item.major}
            onChange={(e) => handleChange(index, 'major', e.target.value)}
            placeholder="Contoh: Teknik Informatika"
            required
          />

          <Input
            label="Tahun"
            value={item.year}
            onChange={(e) => handleChange(index, 'year', e.target.value)}
            placeholder="Contoh: 2018 - 2022"
            required
          />
        </div>
      ))}
    </div>
  );
}
