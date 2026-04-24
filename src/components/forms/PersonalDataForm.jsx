import Input from '../common/Input';
import { useState, useEffect, useRef } from 'react';
import { FiUser, FiX } from 'react-icons/fi';

export default function PersonalDataForm({ data, onChange, errors }) {
  const [photoPreview, setPhotoPreview] = useState(data.photo || null);
  const [isDragging, setIsDragging] = useState(false);
  const photoRef = useRef(data.photo || null);

  useEffect(() => {
    if (data.photo && data.photo !== photoRef.current) {
      photoRef.current = data.photo;
      setPhotoPreview(data.photo);
    }
  }, [data.photo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, photo: photoRef.current, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        photoRef.current = base64;
        setPhotoPreview(base64);
        onChange({ ...data, photo: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    photoRef.current = null;
    setPhotoPreview(null);
    onChange({ ...data, photo: null });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        photoRef.current = base64;
        setPhotoPreview(base64);
        onChange({ ...data, photo: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Data Diri</h2>
      
      <div className="flex flex-col items-center mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Foto Profil</label>
        
        {photoPreview ? (
          <div className="relative">
            <img 
              src={photoPreview} 
              alt="Preview" 
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <button
              type="button"
              onClick={handleRemovePhoto}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
            >
              <FiX size={16} />
            </button>
          </div>
        ) : (
          <label
            className={`w-32 h-32 rounded-full border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${
              isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
            }`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
            <FiUser size={32} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-500">Upload Foto</span>
          </label>
        )}
        
        <p className="text-xs text-gray-500 mt-2">Klik atau drag &amp; drop foto</p>
      </div>
      
      <Input
        label="Nama Lengkap"
        name="fullName"
        value={data.fullName || ''}
        onChange={handleChange}
        error={errors?.fullName}
        placeholder="Contoh: John Doe"
        required
      />
      
      <Input
        label="Job Title"
        name="jobTitle"
        value={data.jobTitle || ''}
        onChange={handleChange}
        placeholder="Contoh: Software Engineer"
      />
      
      <Input
        type="email"
        label="Email"
        name="email"
        value={data.email || ''}
        onChange={handleChange}
        error={errors?.email}
        placeholder="contoh@email.com"
        required
      />
      
      <Input
        type="tel"
        label="Nomor HP"
        name="phone"
        value={data.phone || ''}
        onChange={handleChange}
        error={errors?.phone}
        placeholder="08123456789"
        required
      />
      
      <Input
        type="textarea"
        label="Alamat"
        name="address"
        value={data.address || ''}
        onChange={handleChange}
        error={errors?.address}
        placeholder="Alamat lengkap Anda"
        required
      />
    </div>
  );
}