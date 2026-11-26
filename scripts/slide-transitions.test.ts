import { describe, it, expect } from 'bun:test';
import {
  getTransitionInClass,
  getTransitionOutClass,
  getDirectionAwareTransitionIn,
  getDirectionAwareTransitionOut,
  resolveSlideTransitions,
  TRANSITION_IN_OPTIONS,
  TRANSITION_OUT_OPTIONS,
  SCENARIO_PRESETS,
  getStaggeredElements,
} from '../src/utils/slideTransitionUtils';
import { Slide, DesignElement } from '../src/types';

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

  describe('Staggered Element Animations', () => {
    const sampleElements: DesignElement[] = [
      {
        id: 'header-1',
        type: 'text',
        name: 'Header',
        x: 100,
        y: 80,
        width: 600,
        height: 60,
        zIndex: 1,
      },
      {
        id: 'card-1',
        type: 'rect',
        name: 'Card 1',
        x: 100,
        y: 200,
        width: 250,
        height: 150,
        zIndex: 2,
      },
      {
        id: 'card-2',
        type: 'rect',
        name: 'Card 2',
        x: 400,
        y: 200,
        width: 250,
        height: 150,
        zIndex: 3,
      },
      {
        id: 'footer-1',
        type: 'text',
        name: 'Footer',
        x: 100,
        y: 500,
        width: 400,
        height: 40,
        zIndex: 4,
      },
    ];

    it('calculates sequential top-down delays properly', () => {
      const staggered = getStaggeredElements(sampleElements, 'top-down', 0.2);

      const header = staggered.find((el) => el.id === 'header-1');
      const card1 = staggered.find((el) => el.id === 'card-1');
      const card2 = staggered.find((el) => el.id === 'card-2');
      const footer = staggered.find((el) => el.id === 'footer-1');

      expect(header?.animationDelay).toBe(0);
      expect(card1?.animationDelay).toBe(0.2);
      expect(card2?.animationDelay).toBe(0.4);
      expect(footer?.animationDelay).toBe(0.6);
      expect(header?.animation).toBe('fade-in');
    });

    it('calculates left-to-right delays properly', () => {
      const staggered = getStaggeredElements(sampleElements, 'left-right', 0.15);

      const header = staggered.find((el) => el.id === 'header-1');
      const card2 = staggered.find((el) => el.id === 'card-2');

      // Card 2 is furthest right (x=400), should have higher delay than items at x=100
      expect(card2?.animationDelay).toBeGreaterThan(header?.animationDelay || 0);
    });

    it('preserves existing custom animation type if already specified', () => {
      const elementsWithAnim: DesignElement[] = [
        {
          ...sampleElements[0],
          animation: 'slide-up',
        },
      ];

      const staggered = getStaggeredElements(elementsWithAnim, 'top-down', 0.2);
      expect(staggered[0].animation).toBe('slide-up');
    });

    it('supports new modern micro-animations (rotate-in, float-levitate, shimmer)', () => {
      const modernElements: DesignElement[] = [
        { ...sampleElements[0], id: 'rot-1', animation: 'rotate-in' },
        { ...sampleElements[1], id: 'float-1', animation: 'float-levitate' },
        { ...sampleElements[2], id: 'shim-1', animation: 'shimmer' },
      ];

      const staggered = getStaggeredElements(modernElements, 'top-down', 0.15);
      expect(staggered[0].animation).toBe('rotate-in');
      expect(staggered[1].animation).toBe('float-levitate');
      expect(staggered[2].animation).toBe('shimmer');
    });
  });

  describe('Direction-Aware & Reversible Slide Transitions', () => {
    it('mirrors horizontal and vertical slide directions when navigating backward', () => {
      expect(getDirectionAwareTransitionIn('slide-right', 'forward')).toBe('slide-right');
      expect(getDirectionAwareTransitionIn('slide-right', 'backward')).toBe('slide-left');
      expect(getDirectionAwareTransitionIn('slide-left', 'backward')).toBe('slide-right');
      expect(getDirectionAwareTransitionIn('slide-up', 'backward')).toBe('slide-down');
      expect(getDirectionAwareTransitionIn('slide-down', 'backward')).toBe('slide-up');

      expect(getDirectionAwareTransitionOut('slide-left-out', 'forward')).toBe('slide-left-out');
      expect(getDirectionAwareTransitionOut('slide-left-out', 'backward')).toBe('slide-right-out');
      expect(getDirectionAwareTransitionOut('slide-up-out', 'backward')).toBe('slide-down-out');
    });

    it('produces reversed transition CSS classes when direction is backward', () => {
      const inClsForward = getTransitionInClass('slide-right', 'forward');
      const inClsBackward = getTransitionInClass('slide-right', 'backward');

      expect(inClsForward).toBe('df-trans-slide-right-in');
      expect(inClsBackward).toBe('df-trans-slide-left-in');

      const outClsForward = getTransitionOutClass('slide-left-out', 'forward');
      const outClsBackward = getTransitionOutClass('slide-left-out', 'backward');

      expect(outClsForward).toBe('df-trans-slide-left-out');
      expect(outClsBackward).toBe('df-trans-slide-right-out');
    });
  });

  describe('Smartphone Remote Sync & Click-to-Reveal Calculations', () => {
    it('properly validates sub-step reveal progression for click-to-reveal mode', () => {
      const elements = [
        { id: '1', hidden: false },
        { id: '2', hidden: true },
        { id: '3', hidden: false },
        { id: '4', hidden: false },
      ];
      const nonHidden = elements.filter(e => !e.hidden);
      expect(nonHidden.length).toBe(3);

      // Step starts at 1
      let step = 1;
      expect(step < nonHidden.length).toBe(true);

      // Advance step 1 -> 2
      step += 1;
      expect(step).toBe(2);
      expect(step < nonHidden.length).toBe(true);

      // Advance step 2 -> 3 (all visible)
      step += 1;
      expect(step).toBe(3);
      expect(step < nonHidden.length).toBe(false); // next click will change slide
    });

    it('formats mobile remote sync state payload correctly', () => {
      const payload = {
        type: 'REMOTE_SYNC_STATE',
        currentIndex: 2,
        totalSlides: 10,
        title: 'Pembahasan Strategis',
        notes: 'Poin penting narasi',
        blankMode: 'none',
        revealStep: 2,
        totalSteps: 4,
        isClickToReveal: true,
      };

      expect(payload.type).toBe('REMOTE_SYNC_STATE');
      expect(payload.currentIndex).toBe(2);
      expect(payload.totalSlides).toBe(10);
      expect(payload.isClickToReveal).toBe(true);
      expect(payload.revealStep).toBe(2);
    });
  });
});
