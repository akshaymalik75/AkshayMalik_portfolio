import { useSpring } from "framer-motion";
import { useCallback, useRef } from "react";

type Options = {
  intensity?: number;
  scale?: number;
  perspective?: number;
};

const SPRING = { stiffness: 220, damping: 22, mass: 0.5 };

export const useMouseTilt = ({
  intensity = 10,
  scale = 1.02,
  perspective = 1200,
}: Options = {}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const lift = useSpring(1, SPRING);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      rotateY.set(px * intensity);
      rotateX.set(-py * intensity);
      lift.set(scale);
    },
    [intensity, scale, rotateX, rotateY, lift],
  );

  const onMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    lift.set(1);
  }, [rotateX, rotateY, lift]);

  return {
    ref,
    rotateX,
    rotateY,
    scale: lift,
    perspective,
    onMouseMove,
    onMouseLeave,
  };
};
