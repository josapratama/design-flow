import { TemplateDefinition } from './types';
import { ACADEMIC_DECKS } from './academic';
import { STARTUP_DECKS } from './startup';
import { CORPORATE_DECKS } from './corporate';
import { UIUX_DECKS } from './uiux';
import { CREATIVE_DECKS } from './creative';

export * from './types';
export * from './academic';
export * from './startup';
export * from './corporate';
export * from './uiux';
export * from './creative';

export const STUDIO_TEMPLATES_50: TemplateDefinition[] = [
  ...ACADEMIC_DECKS,    // 10 Academic decks (7-20 slides)
  ...STARTUP_DECKS,     // 10 Startup decks (7-16 slides)
  ...CORPORATE_DECKS,   // 10 Corporate decks (8-20 slides)
  ...UIUX_DECKS,        // 10 UI/UX decks (7-16 slides)
  ...CREATIVE_DECKS,    // 10 Creative decks (7-20 slides)
];

export const TEMPLATES: TemplateDefinition[] = STUDIO_TEMPLATES_50;
