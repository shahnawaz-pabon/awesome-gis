import { useEffect } from "react";

type Handler = (event: KeyboardEvent) => void;

/** Global single-key shortcuts that stay silent while the user is typing. */
export function useHotkeys(bindings: Record<string, Handler>) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, select, [contenteditable=true]");
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (typing && event.key !== "Escape") return;
      const handler = bindings[event.key.toLowerCase()];
      if (handler) {
        event.preventDefault();
        handler(event);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bindings]);
}
