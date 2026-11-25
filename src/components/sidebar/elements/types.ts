import React from 'react';
import { DesignElement } from '../../../types';
import { createBaseElement } from '../sidebarUtils';

export type ElementCategory = 'text' | 'shapes' | 'lines' | 'badges';

export interface CatalogElement {
  id: string;
  category: ElementCategory;
  name: string;
  sub: string;
  icon: React.ElementType;
  color?: string;
  action: () => void;
}

export type AddElementFn = (element: DesignElement) => void;
export type BaseElementFn = typeof createBaseElement;
