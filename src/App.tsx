import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { SplashScreen } from "@/components/feedback/SplashScreen";
import { CommandPalette } from "@/components/command/CommandPalette";
import { HelpDialog } from "@/components/help/HelpDialog";
import { Toaster } from "@/components/feedback/Toaster";
import { AppShell } from "@/components/layout/AppShell";
import { PrintDialog } from "@/components/print/PrintDialog";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";
import { useApplyTheme } from "@/hooks/useIsDark";
import { useDataStore } from "@/store/dataStore";

export default function App() {
  useApplyTheme();
  useGlobalShortcuts();
  const load = useDataStore((s) => s.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <MotionConfig reducedMotion="user">
      <AppShell />
      <PrintDialog />
      <HelpDialog />
      <CommandPalette />
      <Toaster />
      <SplashScreen />
    </MotionConfig>
  );
}
