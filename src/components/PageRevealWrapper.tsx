"use client";

import { motion } from "framer-motion";
import { useLoading } from "./PageTransitionProvider";
import { usePathname } from "next/navigation";

export default function PageRevealWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isExiting, isLoaded } = useLoading();

  const isHomepage = pathname === "/";
  const isBypassed = !isHomepage || isLoaded;

  return (
    <motion.div
      initial={!isBypassed ? { opacity: 0, scale: 1.02, y: 20 } : { opacity: 1, scale: 1, y: 0 }}
      animate={
        (isBypassed || isExiting)
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 1.02, y: 20 }
      }
      transition={{
        duration: isBypassed ? 0.05 : 1.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full flex-grow flex flex-col"
      style={{
        transformOrigin: "center top",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </motion.div>
  );
}
