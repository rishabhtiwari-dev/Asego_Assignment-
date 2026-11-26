import { useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { navigationStyles } from './navigation.styles';

const TAB_BAR_BASE_HEIGHT = 58;
const MIN_BOTTOM_INSET = 8;

export const useMainTabsNavigator = () => {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(MIN_BOTTOM_INSET, insets.bottom);

  const tabBarStyle = useMemo(
    () => [
      navigationStyles.tabBar,
      {
        height: TAB_BAR_BASE_HEIGHT + bottomInset,
        paddingBottom: bottomInset,
      },
    ],
    [bottomInset],
  );

  return { tabBarStyle };
};
