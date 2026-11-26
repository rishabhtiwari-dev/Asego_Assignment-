export type StateFeedbackMode = 'loading' | 'error' | 'empty';

export const SKELETON_CARD_ITEMS = [1, 2, 3];

export const getStateDefaults = (mode: StateFeedbackMode) => {
  if (mode === 'error') {
    return {
      title: 'Something went wrong',
      message:
        'We could not reach the server. Please check your connection and try again.',
      actionLabel: 'Try Again',
    };
  }
  return {
    title: 'Nothing here yet',
    message: 'No records match your current view.',
    actionLabel: 'Refresh',
  };
};
