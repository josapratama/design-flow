import { SmartBlockDefinition } from './types';
import { TIMELINE_BLOCKS } from './timelineBlocks';
import { MATRIX_BLOCKS } from './matrixBlocks';
import { PRICING_BLOCKS } from './pricingBlocks';
import { DASHBOARD_BLOCKS } from './dashboardBlocks';
import { CONTENT_BLOCKS } from './contentBlocks';

export * from './types';
export * from './timelineBlocks';
export * from './matrixBlocks';
export * from './pricingBlocks';
export * from './dashboardBlocks';
export * from './contentBlocks';

export const SMART_BLOCKS: SmartBlockDefinition[] = [
  ...TIMELINE_BLOCKS,
  ...MATRIX_BLOCKS,
  ...PRICING_BLOCKS,
  ...DASHBOARD_BLOCKS,
  ...CONTENT_BLOCKS,
];
