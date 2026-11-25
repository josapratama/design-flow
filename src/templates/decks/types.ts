import { DesignMode, Slide } from '../../types';

export interface TemplateDefinition {
  id: string;
  name: string;
  category: DesignMode;
  description: string;
  icon: string;
  badge: string;
  slides: Slide[];
}

export interface MarketplaceItem extends TemplateDefinition {
  author?: string;
  downloads?: number;
}
