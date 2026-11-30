"use client";

import { HeroUIProvider } from "@heroui/system";
import { ToastProvider } from "@heroui/toast";
import { MotionConfig } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <HeroUIProvider>
        <ToastProvider placement="top-right" toastOffset={16} />
        {children}
      </HeroUIProvider>
    </MotionConfig>
  );
}
