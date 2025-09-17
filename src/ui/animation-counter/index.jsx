import { useEffect, useRef, useState } from "react";
import styles from "./animation-counter.module.scss";

const AnimatedCounter = ({ value, duration = 500 }) => {
  const [displayValue, setDisplayValue] = useState(() => Number(value) || 0);
  const frameRef = useRef(null);
  const startValue = useRef(displayValue);
  const startTime = useRef(null);

  useEffect(() => {
    // ensure value is a number
    const targetValue = Number(value) || 0;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    startValue.current = displayValue;
    startTime.current = null;

    const step = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp;

      const progress = Math.min((timestamp - startTime.current) / duration, 1);

      const newValue =
        startValue.current + (targetValue - startValue.current) * progress;

      setDisplayValue(Math.round(newValue));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value, duration, displayValue]);

  return <span className={styles.tab_count}>{displayValue}</span>;
};

export default AnimatedCounter;
