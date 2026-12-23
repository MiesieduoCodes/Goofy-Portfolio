"use client";

import { LayoutGroup, MotionConfig } from "framer-motion";
import { LangProvider } from "@/lib/i18n";

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  return (
    // "user" turns off transform/layout animations for visitors who ask for reduced motion
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <LayoutGroup>{children}</LayoutGroup>
      </LangProvider>
    </MotionConfig>
  );
}
