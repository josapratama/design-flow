import { TemplateDefinition } from './types';
import { ACADEMIC_TEMPLATES } from './academicDeck';
import { STARTUP_TEMPLATES } from './startupDeck';
import { WIREFRAME_TEMPLATES } from './wireframeDeck';
import { MARKETING_TEMPLATES } from './marketingDeck';

export * from './types';
export * from './academicDeck';
export * from './startupDeck';
export * from './wireframeDeck';
export * from './marketingDeck';

export const TEMPLATES: TemplateDefinition[] = [
  ...ACADEMIC_TEMPLATES,
  ...STARTUP_TEMPLATES,
  ...WIREFRAME_TEMPLATES,
  ...MARKETING_TEMPLATES,
];
