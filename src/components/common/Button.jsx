export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  disabled = false,
  icon,
  type = 'button',
  className = ''
}) {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-primary hover:bg-blue-600 text-white shadow-md disabled:bg-gray-400',
    secondary: 'bg-white hover:bg-gray-50 text-primary border-2 border-primary disabled:border-gray-400 disabled:text-gray-400',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-md disabled:bg-gray-400',
  };
  
  const sizeClasses = {
    small: 'py-2 px-4 text-sm',
    medium: 'py-3 px-6 text-base',
    large: 'py-4 px-8 text-lg',
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
