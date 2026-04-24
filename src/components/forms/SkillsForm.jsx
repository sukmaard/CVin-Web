import { useState } from 'react';
import { FiX } from 'react-icons/fi';

export default function SkillsForm({ data, onChange }) {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !data.includes(inputValue.trim())) {
      onChange([...data, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleRemove = (skillToRemove) => {
    onChange(data.filter(skill => skill !== skillToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd(e);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Keahlian</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tambah Keahlian
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Contoh: JavaScript, Excel, Design"
            className="input-field flex-1"
          />
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Tambah
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-500">Tekan Enter atau klik Tambah untuk menambahkan keahlian</p>
      </div>

      {data.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Keahlian Anda ({data.length})
          </label>
          <div className="flex flex-wrap gap-2">
            {data.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-full"
              >
                <span>{skill}</span>
                <button
                  onClick={() => handleRemove(skill)}
                  className="hover:text-red-500 transition-colors"
                >
                  <FiX size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>Belum ada keahlian. Tambahkan keahlian Anda di atas.</p>
        </div>
      )}
    </div>
  );
}
