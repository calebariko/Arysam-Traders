import { useEffect, useRef } from "react";

// Turns an element's child towards the mouse
export default function useTilt() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    // no tilt on touch screens or for people who prefer reduced motion
    const canTilt = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!canTilt) return;

    const handleMove = (event) => {
      const box = element.getBoundingClientRect();
      // position of the mouse from the centre, between -0.5 and 0.5
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      element.style.setProperty("--tilt-x", `${y * -12}deg`);
      element.style.setProperty("--tilt-y", `${14 + x * 20}deg`);
    };

    // removing the variables returns the element to its resting angle
    const handleLeave = () => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
    };

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);

    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return ref;
}