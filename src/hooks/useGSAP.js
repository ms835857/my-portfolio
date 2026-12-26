import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { useGSAP } from '@gsap/react';

export const useScrollAnimation = (elementRef, animation, options = {}) => {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const animationConfig = {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        ...options.scrollTrigger,
      },
      ...animation,
    };

    gsap.from(element, animationConfig);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [elementRef, animation, options.scrollTrigger]);
};

export const useStaggerAnimation = (elements, animation, stagger = 0.1) => {
  useEffect(() => {
    if (!elements || elements.length === 0) return;

    gsap.from(elements, {
      scrollTrigger: {
        trigger: elements[0],
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      ...animation,
      stagger,
    });
  }, [elements, animation, stagger]);
};
