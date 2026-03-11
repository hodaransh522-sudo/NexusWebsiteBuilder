export type ComponentType = 'text' | 'button' | 'container' | 'image' | 'input' | 'navbar' | 'footer';

export interface ComponentStyles {
  backgroundColor?: string;
  color?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  fontSize?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
  display?: string;
  flexDirection?: 'row' | 'column';
  gap?: string;
  width?: string;
  height?: string;
  border?: string;
}

export interface ComponentData {
  id: string;
  type: ComponentType;
  content?: string;
  styles: ComponentStyles;
  children?: ComponentData[];
  props?: Record<string, any>;
}

export interface BuilderState {
  components: ComponentData[];
  selectedId: string | null;
}
