import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { poiColor } from "@/components/map/markers";
import { PoiIcon } from "@/components/map/PoiIcon";
import { focusPoi } from "@/components/panels/explore/focusPoi";
import { useSearch } from "@/components/panels/explore/useSearch";
import { Kbd } from "@/components/ui/Kbd";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/store/uiStore";
import { COMMANDS } from "./commands";

/** Ctrl/Cmd+K dialog that finds places and runs commands. */
export function CommandPalette() {
  const open = useUiStore((s) => s.paletteOpen);
  const setOpen = useUiStore((s) => s.setPaletteOpen);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="no-print fixed inset-0 z-[3100] flex justify-center bg-black/45 px-4 pt-[12dvh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search or run a command"
            className="glass flex h-fit w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-surface-solid"
            initial={{ y: -16, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Palette close={() => setOpen(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface Item {
  id: string;
  label: string;
  hint: string;
  icon: ReactNode;
  run: () => void;
}

function Palette({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const { results } = useSearch(query, "all", 7);

  const q = query.trim().toLowerCase();
  const commands = COMMANDS.filter((c) => !q || c.label.toLowerCase().includes(q)).slice(0, q ? 6 : 12);
  const items: Item[] = [
    ...commands.map((c) => ({ id: c.id, label: c.label, hint: c.hint, run: c.run, icon: <c.icon size={16} className="text-spotlight" /> })),
    ...(q ? results : []).map((poi) => ({
      id: poi.id,
      label: poi.name,
      hint: poi.subtitle ?? "",
      run: () => focusPoi(poi),
      icon: (
        <span style={{ color: poiColor(poi.kind) }}>
          <PoiIcon kind={poi.kind} size={16} />
        </span>
      ),
    })),
  ];
  const index = Math.min(active, items.length - 1);

  useEffect(() => {
    listRef.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (item?: Item) => {
    if (!item) return;
    close();
    item.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") setActive((index + 1) % items.length);
    else if (e.key === "ArrowUp") setActive((index - 1 + items.length) % items.length);
    else if (e.key === "Enter") run(items[index]);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <div className="flex items-center gap-3 px-5">
        <Search size={18} className="shrink-0 text-accent" />
        <input
          autoFocus
          role="combobox"
          aria-expanded
          aria-controls="palette-list"
          aria-activedescendant={items[index] && `palette-${items[index].id}`}
          aria-label="Search places and commands"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search a place or type a command"
          className="h-14 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
        />
        <Kbd>Esc</Kbd>
      </div>
      <div className="hairline" />
      <ul ref={listRef} id="palette-list" role="listbox" className="scrollbar-thin h-[min(400px,55dvh)] overflow-y-auto p-2">
        {items.map((item, i) => (
          <li
            key={item.id}
            id={`palette-${item.id}`}
            role="option"
            aria-selected={i === index}
            onMouseMove={() => i !== index && setActive(i)}
            onClick={() => run(item)}
            className={cn("flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm", i === index && "bg-accent/12 text-accent")}
          >
            {item.icon}
            <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
            <span className="truncate text-xs text-muted">{item.hint}</span>
          </li>
        ))}
        {!items.length && <li className="px-3 py-10 text-center text-sm text-muted">No place or command matches “{query}”.</li>}
      </ul>
    </>
  );
}
