import { MarketplaceItem } from '../decks/types';
import { TECH_STARTUP_TEMPLATES } from './techStartups';
import { ACADEMIC_RESEARCH_TEMPLATES } from './academicResearch';
import { CORPORATE_FINANCE_TEMPLATES } from './corporateFinance';
import { DESIGN_CREATIVE_TEMPLATES } from './designCreative';
import { WIREFRAME_PRODUCT_TEMPLATES } from './wireframeProduct';

export type { MarketplaceItem } from '../decks/types';
export * from './techStartups';
export * from './academicResearch';
export * from './corporateFinance';
export * from './designCreative';
export * from './wireframeProduct';

export const MARKETPLACE_TEMPLATES_50: MarketplaceItem[] = [
  ...TECH_STARTUP_TEMPLATES,        // 10 Tech & AI Startups (7-16 slides)
  ...ACADEMIC_RESEARCH_TEMPLATES,    // 10 Academic & Research (7-20 slides)
  ...CORPORATE_FINANCE_TEMPLATES,    // 10 Corporate & Finance (8-20 slides)
  ...DESIGN_CREATIVE_TEMPLATES,      // 10 Design & Creative (7-20 slides)
  ...WIREFRAME_PRODUCT_TEMPLATES,    // 10 Wireframe & Product (7-16 slides)
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = MARKETPLACE_TEMPLATES_50;
