/**
 * Formats an integer/number using Indian Rupee grouping (e.g. ₹15,00,000).
 */
export const formatCurrencyINR = (amount: number): string => {
  const isNegative = amount < 0;
  const rounded = Math.round(Math.abs(amount));
  const raw = String(rounded);

  if (raw.length <= 3) {
    return `${isNegative ? '-' : ''}₹${raw}`;
  }

  const lastThree = raw.slice(-3);
  const rest = raw.slice(0, -3);
  const groupedRest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${isNegative ? '-' : ''}₹${groupedRest},${lastThree}`;
};

export const formatCompactINR = (amount: number): string => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, '')} L`;
  }
  return formatCurrencyINR(amount);
};

export const formatFileSize = (bytes: number): string => {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const getFileExtensionLabel = (
  fileName: string,
  mimeType?: string,
): string => {
  const parts = fileName.split('.');
  if (parts.length > 1) {
    return parts[parts.length - 1].toUpperCase().slice(0, 4);
  }
  if (mimeType?.includes('pdf')) {
    return 'PDF';
  }
  if (mimeType?.includes('image')) {
    return 'IMG';
  }
  return 'DOC';
};

export const getInitials = (fullName: string): string => {
  const tokens = fullName.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return 'PP';
  }
  if (tokens.length === 1) {
    return tokens[0].slice(0, 2).toUpperCase();
  }
  return `${tokens[0][0]}${tokens[tokens.length - 1][0]}`.toUpperCase();
};
