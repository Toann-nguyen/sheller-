/* eslint-disable */
export const validateFileExtention = (filename: string) => {
  const allowedFiles = [
    '.pdf',
    '.ppt',
    '.pptx',
    '.doc',
    '.docx',
    '.xls',
    '.xlsx',
    '.txt',
    '.rtf',
  ];
  const mime_file = filename.split('.')[1];
  if (allowedFiles.some((e) => e === `.${mime_file}`)) {
    return true;
  }
  return false;
}

export const isNullOrEmpty = (value) => {
  if (!value) return true;
  if (value === undefined || value === null || value === '') return true;
  return false;
}

export const isNullOrUndefined = (value) => {
  if (value == 0) return false
  if (!value) return true;
  if (value === undefined || value === null || value === '') return true;
  return false;
}

export const ValidateEmail = email => {
  const newEmail = email.trim();
  const re = /^\w+([.-]?\w+)@\w+([.-]?\w+)(.\w{2,3})+$/;
  return re.test(newEmail);
};

export const isArrayOrEmty = (value) => {
  if (Array.isArray(value) && value.length == 0) {
    return true
  }
  if (value == null || value == undefined) {
    return true
  }
  return false;
};

export function isLatinWithoutSpaces(text) {
  return /^[a-zA-Z]*$/.test(text);
}

export const isVietnamesePhoneNumber = (number) => {
  return /(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/.test(number);
}

export function validatePhoneNumber(phoneNumber) {
  if (!phoneNumber) return false;
  phoneNumber = phoneNumber.replace(/\D/g, '');

  // Loại bỏ tiền tố `84` hoặc `+84`, sau đó kiểm tra nếu còn lại đúng 9 chữ số và bắt đầu bằng số `3, 5, 7, 8, 9`.
  if (phoneNumber.startsWith('84')) {
    phoneNumber = phoneNumber.slice(2);
  } else if (phoneNumber.startsWith('0')) {
    phoneNumber = phoneNumber.slice(1);
  }

  const mobileRegex = /^[35789]\d{8}$/; // Chỉ các đầu số hợp lệ của Việt Nam

  // Kiểm tra nếu số điện thoại sau khi chuẩn hóa có độ dài 9 chữ số và khớp với regex.
  return phoneNumber.length === 9 && mobileRegex.test(phoneNumber);
}