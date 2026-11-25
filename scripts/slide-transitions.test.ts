import { describe, it, expect } from 'bun:test';
import {
  getTransitionInClass,
  getTransitionOutClass,
  resolveSlideTransitions,
  TRANSITION_IN_OPTIONS,
  TRANSITION_OUT_OPTIONS,
  SCENARIO_PRESETS,
} from '../src/utils/slideTransitionUtils';
import { Slide } from '../src/types';

describe('Slide Transitions Engine (In & Out)', () => {
  it('resolves default transitions when slide has no transition properties', () => {
    const slide: Partial<Slide> = { id: 'slide-1' };
    const { effectiveIn, effectiveOut, inDuration, outDuration } = resolveSlideTransitions(slide);

    expect(effectiveIn).toBe('fade');
    expect(effectiveOut).toBe('none');
    expect(inDuration).toBe(0.35);
    expect(outDuration).toBe(0.3);
  });

  it('preserves legacy slide.transition property as effectiveIn', () => {
    const slide: Partial<Slide> = {
      id: 'slide-2',
      transition: 'zoom',
      transitionDuration: 0.5,
    };
    const { effectiveIn, inDuration } = resolveSlideTransitions(slide);

    expect(effectiveIn).toBe('zoom');
    expect(inDuration).toBe(0.5);
    expect(getTransitionInClass(effectiveIn)).toBe('df-trans-zoom-in');
  });

  it('prefers explicit transitionIn over legacy transition', () => {
    const slide: Partial<Slide> = {
      id: 'slide-3',
      transition: 'fade',
      transitionIn: 'slide-right',
      transitionInDuration: 0.4,
    };
    const { effectiveIn, inDuration } = resolveSlideTransitions(slide);

    expect(effectiveIn).toBe('slide-right');
    expect(inDuration).toBe(0.4);
    expect(getTransitionInClass(effectiveIn)).toBe('df-trans-slide-right-in');
  });

  it('supports separate in and out transitions', () => {
    const slide: Partial<Slide> = {
      id: 'slide-4',
      transitionIn: 'slide-right',
      transitionOut: 'slide-left-out',
      transitionInDuration: 0.35,
      transitionOutDuration: 0.28,
    };
    const { effectiveIn, effectiveOut, inDuration, outDuration } = resolveSlideTransitions(slide);

    expect(effectiveIn).toBe('slide-right');
    expect(effectiveOut).toBe('slide-left-out');
    expect(inDuration).toBe(0.35);
    expect(outDuration).toBe(0.28);
    expect(getTransitionInClass(effectiveIn)).toBe('df-trans-slide-right-in');
    expect(getTransitionOutClass(effectiveOut)).toBe('df-trans-slide-left-out');
  });

  it('supports exit-only transition without entrance', () => {
    const slide: Partial<Slide> = {
      id: 'slide-5',
      transitionIn: 'none',
      transitionOut: 'fade-out',
    };
    const { effectiveIn, effectiveOut } = resolveSlideTransitions(slide);

    expect(effectiveIn).toBe('none');
    expect(effectiveOut).toBe('fade-out');
    expect(getTransitionInClass(effectiveIn)).toBe('');
    expect(getTransitionOutClass(effectiveOut)).toBe('df-trans-fade-out');
  });

  it('supports entrance-only transition without exit delay', () => {
    const slide: Partial<Slide> = {
      id: 'slide-6',
      transitionIn: 'blur-fade',
      transitionOut: 'none',
    };
    const { effectiveIn, effectiveOut } = resolveSlideTransitions(slide);

    expect(effectiveIn).toBe('blur-fade');
    expect(effectiveOut).toBe('none');
    expect(getTransitionInClass(effectiveIn)).toBe('df-trans-blur-fade-in');
    expect(getTransitionOutClass(effectiveOut)).toBe('');
  });

  it('all SCENARIO_PRESETS produce valid transition classes', () => {
    for (const preset of SCENARIO_PRESETS) {
      if (preset.transitionIn !== 'none') {
        const inCls = getTransitionInClass(preset.transitionIn);
        expect(inCls.length).toBeGreaterThan(0);
      }
      if (preset.transitionOut !== 'none') {
        const outCls = getTransitionOutClass(preset.transitionOut);
        expect(outCls.length).toBeGreaterThan(0);
      }
    }
  });

  it('TRANSITION_IN_OPTIONS and TRANSITION_OUT_OPTIONS have non-empty labels and values', () => {
    expect(TRANSITION_IN_OPTIONS.length).toBeGreaterThanOrEqual(8);
    expect(TRANSITION_OUT_OPTIONS.length).toBeGreaterThanOrEqual(8);

    TRANSITION_IN_OPTIONS.forEach((opt) => {
      expect(opt.value).toBeDefined();
      expect(opt.label.length).toBeGreaterThan(0);
    });

    TRANSITION_OUT_OPTIONS.forEach((opt) => {
      expect(opt.value).toBeDefined();
      expect(opt.label.length).toBeGreaterThan(0);
    });
  });
});
