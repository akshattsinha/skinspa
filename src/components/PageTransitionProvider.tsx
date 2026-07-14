"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import LoadingScreen from "./LoadingScreen";

interface LoadingContextType {
  isLoaded: boolean;
  isExiting: boolean;
}

const LoadingContext = createContext<LoadingContextType>({
  isLoaded: false,
  isExiting: false,
});

export const useLoading = () => useContext(LoadingContext);

export default function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const isHomepage = pathname === "/";

    // If it's not the homepage, bypass the loader immediately
    if (!isHomepage) {
      setIsLoaded(true);
      setIsExiting(true);
      setShowLoader(false);
      return;
    }

    // Sequence timing for the homepage loading screen
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2600);

    const completeTimer = setTimeout(() => {
      setIsLoaded(true);
      setShowLoader(false);
    }, 3600);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, []); // Run only once when the provider mounts globally

  // Avoid hydration mismatch by rendering a transparent container during SSR
  if (!mounted) {
    return (
      <div className="w-full flex-grow flex flex-col opacity-0">
        {children}
      </div>
    );
  }

  // The loader should only show/animate on the homepage and before it is completed
  const isHomepage = pathname === "/";
  const isBypassed = !isHomepage || isLoaded;

  return (
    <LoadingContext.Provider
      value={{
        isLoaded: isBypassed || isLoaded,
        isExiting: isBypassed || isExiting,
      }}
    >
      {showLoader && !isBypassed && (
        <LoadingScreen isExiting={isExiting} />
      )}
      {children}
    </LoadingContext.Provider>
  );
}
