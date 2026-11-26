import { useCallback, useState } from 'react';
import { DEMO_CREDENTIALS } from '../../constants';
import { useApp } from '../../store';
import {
  KEYBOARD_AVOIDING_BEHAVIOR,
  LoginValidationErrors,
  validateLoginForm,
} from '../../utils';

export const useLoginScreen = () => {
  const { login } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginValidationErrors>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleEmailChange = useCallback((value: string) => {
    setEmail(value);
    setAuthError(null);
    setFieldErrors(prev => ({ ...prev, email: undefined }));
  }, []);

  const handlePasswordChange = useCallback((value: string) => {
    setPassword(value);
    setAuthError(null);
    setFieldErrors(prev => ({ ...prev, password: undefined }));
  }, []);

  const toggleShowPassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const handleFillDemoCredentials = useCallback(() => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setFieldErrors({});
    setAuthError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    const errors = validateLoginForm({ email, password });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setAuthError(null);
    try {
      await login({ email, password });
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to sign in.',
      );
    } finally {
      setSubmitting(false);
    }
  }, [email, login, password]);

  return {
    email,
    password,
    showPassword,
    isPasswordHidden: !showPassword,
    keyboardBehavior: KEYBOARD_AVOIDING_BEHAVIOR,
    fieldErrors,
    authError,
    submitting,
    demoEmail: DEMO_CREDENTIALS.email,
    demoPassword: DEMO_CREDENTIALS.password,
    handleEmailChange,
    handlePasswordChange,
    toggleShowPassword,
    handleFillDemoCredentials,
    handleSubmit,
  };
};
