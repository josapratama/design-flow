import { Slide, DesignElement, DesignMode } from '../types';
import { TemplateDefinition } from './decks/types';

export function makeEl(
  id: string,
  type: DesignElement['type'],
  x: number,
  y: number,
  width: number,
  height: number,
  props: Partial<DesignElement> = {}
): DesignElement {
  return {
    id,
    type,
    name: props.name ?? type,
    x,
    y,
    width,
    height,
    zIndex: props.zIndex ?? 1,
    content: props.content ?? '',
    fill: props.fill ?? 'transparent',
    color: props.color ?? '#f8fafc',
    fontSize: props.fontSize ?? 16,
    fontWeight: props.fontWeight ?? 'normal',
    textAlign: props.textAlign ?? 'left',
    borderRadius: props.borderRadius ?? 0,
    ...props,
  };
}

export function makeSlide(
  id: string,
  title: string,
  background: string,
  elements: DesignElement[],
  notes: string = ''
): Slide {
  return {
    id,
    title,
    background,
    width: 1920,
    height: 1080,
    presetName: 'Slide 16:9 (FHD)',
    transition: 'fade',
    notes,
    elements,
  };
}
