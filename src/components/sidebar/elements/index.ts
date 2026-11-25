import { AddElementFn, BaseElementFn, CatalogElement } from './types';
import { getTextPresets } from './textPresets';
import { getShapePresets } from './shapePresets';
import { getLinePresets } from './linePresets';
import { getBadgePresets } from './badgePresets';

export * from './types';
export * from './textPresets';
export * from './shapePresets';
export * from './linePresets';
export * from './badgePresets';

export function getAllElementPresets(onAddElement: AddElementFn, createBaseElement: BaseElementFn): CatalogElement[] {
  return [
    ...getTextPresets(onAddElement, createBaseElement),
    ...getShapePresets(onAddElement, createBaseElement),
    ...getLinePresets(onAddElement, createBaseElement),
    ...getBadgePresets(onAddElement, createBaseElement),
  ];
}
