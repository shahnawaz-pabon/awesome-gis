const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Popup markup for polygon layers, which are too many to give each a React popup. */
export function areaPopup(kind: string, name: string, subtitle: string, facts: [label: string, value: string][]) {
  return `
    <div class="space-y-1 p-4 text-fg">
      <div class="eyebrow">${escape(kind)}</div>
      <div class="text-base font-bold">${escape(name)}</div>
      ${subtitle ? `<div class="text-xs text-muted">${escape(subtitle)}</div>` : ""}
      <dl class="flex gap-4 pt-1.5 text-xs">
        ${facts.map(([l, v]) => `<div><dt class="text-muted">${escape(l)}</dt><dd class="font-bold">${escape(v)}</dd></div>`).join("")}
      </dl>
    </div>`;
}
