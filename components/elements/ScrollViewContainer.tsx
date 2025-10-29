"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

type ScrollViewContainerProps = {
  children: ReactNode;
};

export function ScrollViewContainer({ children }: ScrollViewContainerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: "-10% 0px", once: true });
  return (
    <motion.div
      ref={ref}
      initial={false}
      transition={{
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      }}
      viewport={{
        amount: 0.5,
        once: true,
      }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
    >
      {children}
    </motion.div>
  );
}
