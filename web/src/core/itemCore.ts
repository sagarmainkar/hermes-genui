// The shared item contract, web half (0.6 experiment): the same agreement blocks/core.py names on the Python
// side — identity, detail, actions, saved-state key, accessibility words and unknown-value handling — so a
// collection item reads the same whichever half drew it. A reading contract, not a wire format: stored boards
// keep their shape, and saved state still files where it always did (stateKey names where it belongs; nothing
// on disk moves until a migration is agreed).

export type ItemAction = { label: string; run?: string; url?: string; ask?: string };

export type ItemCore = {
  kind: string;
  index: number;
  identity: string;
  title: string;
  detail: string;
  actions: ItemAction[];
  stateKey: string;
  accessibilityLabel: string;
  accessibilityDescription: string;
  unknownFields: string[];
};

export const UNKNOWN_SLOT = "–";
export const UNKNOWN_WORD = "unknown";

/** The word a model writes when it measured and found nothing: " Unknown " → true; null → false. */
export function isUnknownWord(value: unknown): boolean {
  return typeof value === "string" && value.trim().toLowerCase() === UNKNOWN_WORD;
}

/** How one field stands: "absent", "null", "unknown" (the word), or "known" (a written 0 is known). */
export function unknownKind(item: Record<string, unknown>, field: string): "absent" | "null" | "unknown" | "known" {
  if (!(field in item)) return "absent";
  const value = item[field];
  if (value === null) return "null";
  if (isUnknownWord(value)) return "unknown";
  return "known";
}

/** The named fields that are explicitly unknown, in the order asked; absent fields never count. */
export function unknownFields(item: Record<string, unknown>, fields: readonly string[]): string[] {
  return fields.filter((field) => ["null", "unknown"].includes(unknownKind(item, field)));
}

function textOf(value: unknown, max = 300): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function firstOf(item: Record<string, unknown>, fields: readonly string[], max = 300): string {
  for (const field of fields) {
    const found = textOf(item[field], max);
    if (found) return found;
  }
  return "";
}

/** The item's actions in reading order: its own run/url/ask, then action, then secondary. */
function actionsOf(item: Record<string, unknown>): ItemAction[] {
  const found: ItemAction[] = [];
  if (textOf(item.run) || textOf(item.url) || textOf(item.ask)) {
    found.push({
      label: firstOf(item, ["title", "name", "label", "text"]),
      run: textOf(item.run) || undefined,
      url: textOf(item.url) || undefined,
      ask: textOf(item.ask) || undefined,
    });
  }
  for (const key of ["action", "secondary"] as const) {
    const action = item[key];
    if (action && typeof action === "object" && textOf((action as Record<string, unknown>).label)) {
      const a = action as Record<string, unknown>;
      found.push({
        label: textOf(a.label, 40),
        run: textOf(a.run) || undefined,
        url: textOf(a.url) || undefined,
        ask: textOf(a.ask) || undefined,
      });
    }
  }
  return found;
}

export type ItemCoreOptions = {
  titleFields?: readonly string[];
  titleLimit?: number;
  /** The item's detail as words (the web reader's info title / note), where the block has one. */
  detail?: string;
  unknown?: readonly string[];
};

/**
 * One collection item read through the shared contract, mirroring blocks/core.py item_core.
 * itemCore("checklist", { id: "passport", text: "Passport" }, 0, { titleFields: ["text", "title"] })
 *   → identity "passport", stateKey "checklist:passport". Without an id the identity is positional.
 */
export function itemCore(kind: string, item: unknown, index: number, options: ItemCoreOptions = {}): ItemCore {
  const row: Record<string, unknown> =
    typeof item === "string" ? { title: item } : item && typeof item === "object" ? (item as Record<string, unknown>) : {};
  const title = firstOf(row, options.titleFields ?? ["title", "name", "label", "text"], options.titleLimit ?? 300);
  const identity = textOf(row.id, 40) || String(index);
  const detail = options.detail ?? "";
  const gaps = unknownFields(row, options.unknown ?? []);
  const description = [detail, gaps.length ? `unknown: ${gaps.join(", ")}` : ""].filter(Boolean).join("; ");
  return {
    kind,
    index,
    identity,
    title,
    detail,
    actions: actionsOf(row),
    stateKey: `${kind}:${identity}`,
    accessibilityLabel: title,
    accessibilityDescription: description,
    unknownFields: gaps,
  };
}
