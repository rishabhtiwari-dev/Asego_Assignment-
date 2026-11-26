import { useApp } from '../store';

export const useAppNavigator = () => {
  const { isHydrating, session } = useApp();

  return {
    isHydrating,
    isAuthenticated: Boolean(session),
  };
};
