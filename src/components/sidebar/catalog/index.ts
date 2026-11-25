import { AddElementFn, BaseElementFn, ComponentDef } from './types';
import { getFormComponents } from './formComponents';
import { getDataComponents } from './dataComponents';
import { getChartComponents } from './chartComponents';
import { getNavComponents } from './navComponents';
import { getContentComponents } from './contentComponents';
import { getWireframeComponents } from './wireframeComponents';
import { getTechComponents } from './techComponents';

export * from './types';

export function getAllComponents(add: AddElementFn, base: BaseElementFn): ComponentDef[] {
  return [
    ...getFormComponents(add, base),
    ...getDataComponents(add, base),
    ...getChartComponents(add, base),
    ...getNavComponents(add, base),
    ...getContentComponents(add, base),
    ...getWireframeComponents(add, base),
    ...getTechComponents(add, base),
  ];
}
