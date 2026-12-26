import React from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

export const useTilt = (maxTilt = 9) => {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt - 2, maxTilt + 2]), {
    stiffness: 260,
    damping: 22,
  });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    px.set(0);
    py.set(0);
  };

  return { rotateX, rotateY, onMouseMove, onMouseLeave };
};
