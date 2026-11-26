import {
  formatCompactINR,
  formatCurrencyINR,
  formatDisplayDate,
  formatFileSize,
  getFileExtensionLabel,
  parseIsoDate,
  validateClaimForm,
  validateLoginForm,
} from '../src/utils';

describe('formatters', () => {
  it('formats Indian Rupee currency accurately', () => {
    expect(formatCurrencyINR(0)).toBe('₹0');
    expect(formatCurrencyINR(950)).toBe('₹950');
    expect(formatCurrencyINR(18500)).toBe('₹18,500');
    expect(formatCurrencyINR(1500000)).toBe('₹15,00,000');
  });

  it('formats compact INR figures', () => {
    expect(formatCompactINR(1500000)).toBe('₹15 L');
    expect(formatCompactINR(145000)).toBe('₹1.45 L');
    expect(formatCompactINR(12500000)).toBe('₹1.25 Cr');
  });

  it('formats file sizes into B, KB, and MB', () => {
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(2048)).toBe('2.0 KB');
    expect(formatFileSize(1024 * 1024 * 1.5)).toBe('1.50 MB');
  });

  it('extracts extension labels from filename or mimeType', () => {
    expect(getFileExtensionLabel('bill.pdf', 'application/pdf')).toBe('PDF');
    expect(getFileExtensionLabel('photo', 'image/jpeg')).toBe('IMG');
  });
});

describe('validators', () => {
  it('validates login email and password fields', () => {
    expect(validateLoginForm({ email: 'bad', password: '123' })).toEqual({
      email: 'Enter a valid email address.',
      password: 'Password must be at least 6 characters.',
    });

    expect(
      validateLoginForm({
        email: 'rishabh@asego.in',
        password: 'Policy@2026',
      }),
    ).toEqual({});
  });

  it('requires 1 to 3 attachments and valid fields on Raise Claim form', () => {
    const missingErrors = validateClaimForm({
      policyId: '',
      claimType: '',
      incidentDate: '',
      estimatedAmountText: '0',
      description: 'Short',
      documents: [],
    });

    expect(missingErrors.policyId).toBeDefined();
    expect(missingErrors.claimType).toBeDefined();
    expect(missingErrors.incidentDate).toBeDefined();
    expect(missingErrors.estimatedAmount).toBeDefined();
    expect(missingErrors.description).toBeDefined();
    expect(missingErrors.documents).toBeDefined();

    const validErrors = validateClaimForm({
      policyId: 'pol-001',
      claimType: 'Baggage Delay / Loss',
      incidentDate: '2026-11-18',
      estimatedAmountText: '12500',
      description: 'Checked suitcase delayed at airport for over 20 hours.',
      documents: [
        {
          id: 'doc-1',
          name: 'pir_report.pdf',
          size: 400000,
          mimeType: 'application/pdf',
          uri: 'file://pir_report.pdf',
          isImage: false,
        },
      ],
    });

    expect(validErrors).toEqual({});
  });
});

describe('date utils', () => {
  it('parses date-only strings as local midnight (no timezone day shift)', () => {
    const parsed = parseIsoDate('2026-03-01');
    expect(parsed.getFullYear()).toBe(2026);
    expect(parsed.getMonth()).toBe(2);
    expect(parsed.getDate()).toBe(1);
    expect(formatDisplayDate('2026-03-01')).toBe('01 Mar 2026');
  });
});
