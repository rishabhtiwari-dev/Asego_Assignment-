import { CLAIM_LIMITS } from '../constants';
import type { ClaimAttachment, LoginCredentials } from '../types';

export interface LoginValidationErrors {
  email?: string;
  password?: string;
}

export interface ClaimValidationInput {
  policyId: string;
  claimType: string;
  incidentDate: string;
  estimatedAmountText: string;
  description: string;
  documents: ClaimAttachment[];
}

export interface ClaimValidationErrors {
  policyId?: string;
  claimType?: string;
  incidentDate?: string;
  estimatedAmount?: string;
  description?: string;
  documents?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLoginForm = (
  credentials: LoginCredentials,
): LoginValidationErrors => {
  const errors: LoginValidationErrors = {};
  const trimmedEmail = credentials.email.trim();

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!credentials.password) {
    errors.password = 'Password is required.';
  } else if (credentials.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
};

export const validateClaimForm = (
  input: ClaimValidationInput,
): ClaimValidationErrors => {
  const errors: ClaimValidationErrors = {};

  if (!input.policyId) {
    errors.policyId = 'Please select an active policy.';
  }

  if (!input.claimType) {
    errors.claimType = 'Please select a claim type.';
  }

  if (!input.incidentDate) {
    errors.incidentDate = 'Incident date is required.';
  } else {
    const normalizedDateStr = /^\d{4}-\d{2}-\d{2}$/.test(input.incidentDate)
      ? `${input.incidentDate}T00:00:00`
      : input.incidentDate;
    const selectedDate = new Date(normalizedDateStr);
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    if (Number.isNaN(selectedDate.getTime())) {
      errors.incidentDate = 'Enter a valid incident date.';
    } else if (selectedDate.getTime() > endOfToday.getTime()) {
      errors.incidentDate = 'Incident date cannot be in the future.';
    }
  }

  const numericAmount = Number(
    input.estimatedAmountText.replace(/,/g, '').trim(),
  );
  if (!input.estimatedAmountText.trim()) {
    errors.estimatedAmount = 'Enter an estimated claim amount.';
  } else if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    errors.estimatedAmount = 'Estimated amount must be greater than ₹0.';
  }

  const trimmedDescription = input.description.trim();
  if (!trimmedDescription) {
    errors.description = 'Please describe what happened.';
  } else if (trimmedDescription.length < CLAIM_LIMITS.minDescriptionLength) {
    errors.description = `Provide at least ${CLAIM_LIMITS.minDescriptionLength} characters of detail.`;
  }

  if (input.documents.length < CLAIM_LIMITS.minAttachments) {
    errors.documents = `Attach at least ${CLAIM_LIMITS.minAttachments} supporting document (up to ${CLAIM_LIMITS.maxAttachments}).`;
  } else if (input.documents.length > CLAIM_LIMITS.maxAttachments) {
    errors.documents = `You can attach up to ${CLAIM_LIMITS.maxAttachments} documents per claim.`;
  }

  return errors;
};
