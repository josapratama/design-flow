import { DesignElement, ElementType } from "../../types";
import { genElementId } from "../../utils/id";

export const createBaseElement = (
  type: ElementType,
  name: string,
  width: number,
  height: number,
  overrides: Partial<DesignElement> = {},
): DesignElement => ({
  id: genElementId(),
  type,
  name,
  x: 120,
  y: 120,
  width,
  height,
  zIndex: 10,
  ...overrides,
});
