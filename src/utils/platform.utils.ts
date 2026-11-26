import { Platform } from 'react-native';

export const KEYBOARD_AVOIDING_BEHAVIOR =
  Platform.OS === 'ios' ? ('padding' as const) : undefined;
