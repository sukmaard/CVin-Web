export default function Input({
  type = 'text',
  label,
  value,
  onChange,
  error,
  placeholder,
  required = false,
  name,
  className = ''
}) {
  const isTextarea = type === 'textarea';
  
  const InputComponent = isTextarea ? 'textarea' : 'input';
  
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <InputComponent
        type={isTextarea ? undefined : type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={isTextarea ? 4 : undefined}
        className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
