import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const CustomCursor = () => {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [isOrange, setIsOrange] = useState(true);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => setIsOrange((prev) => !prev), 2000);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduceMotion) return undefined;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target?.closest?.('a, button, [role="button"], input, textarea, select');
      setHovering(Boolean(target));
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible, reduceMotion]);

  if (reduceMotion || !visible) return null;

  return (
    <>
      {/* Outer Smooth Spring Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: clicking ? 0.75 : hovering ? 1.65 : 1,
          borderColor: isOrange
            ? (hovering ? 'rgba(249, 115, 22, 0.95)' : 'rgba(249, 115, 22, 0.65)')
            : (hovering ? 'rgba(56, 189, 248, 0.95)' : 'rgba(56, 189, 248, 0.65)'),
          backgroundColor: hovering
            ? (isOrange ? 'rgba(249, 115, 22, 0.12)' : 'rgba(56, 189, 248, 0.12)')
            : 'transparent',
        }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none fixed left-0 top-0 z-[99999] hidden h-8 w-8 rounded-full border-2 md:block will-change-transform"
      />

      {/* Inner Precision Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: clicking ? 1.4 : hovering ? 0.5 : 1,
          backgroundColor: isOrange ? '#f97316' : '#38bdf8',
          boxShadow: isOrange
            ? '0 0 10px rgba(249,115,22,0.85)'
            : '0 0 10px rgba(56,189,248,0.85)',
        }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none fixed left-0 top-0 z-[99999] hidden h-2 w-2 rounded-full md:block will-change-transform"
      />
    </>
  );
};

export default CustomCursor;
