import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/motion.js';

const DURATION_MS = 450;

/** A number that counts up or down to its new value. */
export default function AnimatedNumber({ value }) {
  const [displayedValue, setDisplayedValue] = useState(value);
  const displayedValueRef = useRef(value); // where the next count starts from

  useEffect(() => {
    const startValue = displayedValueRef.current;
    if (startValue === value) return undefined;

    const startTime = performance.now();
    let frame;

    function show(number) {
      displayedValueRef.current = number;
      setDisplayedValue(number);
    }

    function step(now) {
      const progress = prefersReducedMotion
        ? 1
        : Math.min(1, Math.max(0, (now - startTime) / DURATION_MS));
      show(Math.round(startValue + (value - startValue) * progress));
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return displayedValue;
}
