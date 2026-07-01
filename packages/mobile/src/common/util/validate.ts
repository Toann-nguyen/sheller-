import { tronLog } from "./log";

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
  if (value === undefined || value === null || value.trim() === '') return true;
  return false;
}