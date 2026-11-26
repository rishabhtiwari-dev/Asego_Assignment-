/**
 * View-model for any selectable chip / segment / pill rendered by a screen.
 * Hooks build these so the view only has to render them.
 */
export interface SelectableOption<K extends string | number = string> {
  key: K;
  label: string;
  isSelected: boolean;
  onPress: () => void;
}
