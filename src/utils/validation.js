export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone) {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

export function validateRequired(value) {
  return value && value.trim().length > 0;
}

export function validatePersonalData(data) {
  const errors = {};

  if (!validateRequired(data.fullName)) {
    errors.fullName = 'Nama lengkap wajib diisi';
  }

  if (!validateRequired(data.email)) {
    errors.email = 'Email wajib diisi';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Format email tidak valid';
  }

  if (!validateRequired(data.phone)) {
    errors.phone = 'Nomor HP wajib diisi';
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Format nomor HP tidak valid';
  }

  if (!validateRequired(data.address)) {
    errors.address = 'Alamat wajib diisi';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
