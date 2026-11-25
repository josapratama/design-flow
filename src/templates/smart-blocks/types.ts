import { DesignElement } from '../../types';

export interface SmartBlockDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'slide' | 'uiux' | 'all';
  generateElements: (startX: number, startY: number) => DesignElement[];
}
