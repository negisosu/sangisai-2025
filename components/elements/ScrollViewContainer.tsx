"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type ScrollViewContainerProps = {
  children: ReactNode;
};

export function ScrollViewContainer({ children }: ScrollViewContainerProps) {
  return (
    <motion.div
      initial={false}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      }}
      viewport={{
        amount: 0.5,
        once: true,
      }}
      style={{
        opacity: 0,
        y: 100,
      }}
    >
      {children}
    </motion.div>
  );
}
