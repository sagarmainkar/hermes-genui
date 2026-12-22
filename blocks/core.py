"""The shared item contract for collection blocks (0.6 experiment).

List rows, checklist items and cards already agree on more than their modules say: each item may carry a stable
id, details behind an info list, an action, saved state, words for a screen reader, a text/export form, and
values that are explicitly unknown rather than absent. This module names that agreement once, so a cross-cutting
rule (starting with unknown-value handling) is written in one place and inherited by each migrated block.

It is a reading contract, not a new wire format: stored boards keep their current shape, and each block keeps
its own checker and drawing. ``item_core`` only normalises what is already there.
"""

import re
from dataclasses import dataclass

from .common import CONTROL, first_of, fmt_num, has_text, is_number, md_escape, safe_text
from .info_text import info_line

# How an explicitly unknown value reads in a compact slot. A missing field is absence and reads as nothing;
# a written null (or the word "unknown", where a block accepts it) is a measured gap and keeps its place.
UNKNOWN_SLOT = "–"
UNKNOWN_WORD = "unknown"

# The one table-cell rule, both halves: a cell keeps up to 500 characters whole; longer text is cut between
# words and ends in "…" (the drawing's CELL_MAX/cutAtWord, web/src/blocks/table/read.ts and core/fields.ts).
# Text fallback and export inherit it here instead of cutting at 80: the chat message is already capped as a
# whole (hooks/text_fallback.py LIMIT) and an export file should not silently lose cell text the board shows.
CELL_MAX = 500


@dataclass(frozen=True)
class ItemAction:
    """One thing an item can do: send a message (run), open a link (url), or both, under a label."""

    label: str
    run: str = ""
    url: str = ""
    ask: str = ""


@dataclass(frozen=True)
class ItemCore:
    """What every migrated collection item offers, whatever block drew it.

    identity is the item's own id when it carries one, else its position as text (like today's saved
    checklist ticks). state_key is where saved state for this item belongs: "<kind>:<identity>". detail is the
    item's info as one indented text line. export_text is the item's own text form, as its block renders it.
    unknown_fields names the fields the caller asked about that are explicitly unknown (null or "unknown"),
    never merely absent.
    """

    kind: str
    index: int
    identity: str
    title: str
    detail: str = ""
    actions: tuple[ItemAction, ...] = ()
    state_key: str = ""
    accessibility_label: str = ""
    accessibility_description: str = ""
    export_text: str = ""
    unknown_fields: tuple[str, ...] = ()


def is_unknown_word(value: object) -> bool:
    """The word a model writes when it measured and found nothing: " Unknown " → True; None → False."""
    return isinstance(value, str) and value.strip().lower() == UNKNOWN_WORD


def unknown_kind(item: dict, field: str) -> str:
    """How one field stands: "absent", "null", "unknown" (the word), or "known".

    {"price": None} price → "null"; {} price → "absent"; {"value": "unknown"} value → "unknown";
    {"value": 0} value → "known" (a written zero is a measurement, never a gap).
    """
    if field not in item:
        return "absent"
    value = item[field]
    if value is None:
        return "null"
    if is_unknown_word(value):
        return "unknown"
    return "known"


def unknown_fields(item: dict, fields: tuple[str, ...]) -> tuple[str, ...]:
    """The named fields that are explicitly unknown, in the order asked; absent fields never count."""
    return tuple(field for field in fields if unknown_kind(item, field) in ("null", "unknown"))


def any_unknown(values: tuple[object, ...]) -> bool:
    """True when any of these values positively reports unknown (null or the word), not merely missing."""
    return any(value is None or is_unknown_word(value) for value in values)


def value_slot(item: dict, fields: tuple[str, ...], *, unknown_word_slot: bool = False) -> str:
    """The first readable value among fields, as compact text.

    A written null in the first field that carries anything reads as the unknown slot and stops the search:
    {"price": None, "badge": "Iconic"} → "–". An empty string is not a value and the search moves on:
    {"value": "", "badge": "Iconic"} → "Iconic". The word "unknown" reads as itself unless
    unknown_word_slot asks for the slot instead. {} → "".
    """
    for field in fields:
        kind = unknown_kind(item, field)
        if kind == "absent":
            continue
        if kind == "null":
            return UNKNOWN_SLOT
        if kind == "unknown" and unknown_word_slot:
            return UNKNOWN_SLOT
        value = safe_text(item[field], 40)
        if value:
            return value
    return ""


def _actions(item: dict) -> tuple[ItemAction, ...]:
    """The item's actions in reading order: its own run/url, then action, then secondary."""
    found = []
    if has_text(item.get("run")) or has_text(item.get("url")) or has_text(item.get("ask")):
        found.append(ItemAction(label=first_of(item, "title", "name", "label", "text"),
                                run=safe_text(item.get("run")), url=safe_text(item.get("url")),
                                ask=safe_text(item.get("ask"))))
    for key in ("action", "secondary"):
        action = item.get(key)
        if isinstance(action, dict) and has_text(action.get("label")):
            found.append(ItemAction(label=safe_text(action.get("label"), 40),
                                    run=safe_text(action.get("run")), url=safe_text(action.get("url")),
                                    ask=safe_text(action.get("ask"))))
    return tuple(found)


def item_core(kind: str, item: object, index: int, *,
              title_fields: tuple[str, ...] = ("title", "name", "label", "text"), title_limit: int = 300,
              export_text: str = "", detail_indent: str = "  ",
              unknown: tuple[str, ...] = ()) -> ItemCore:
    """One collection item read through the shared contract.

    item_core("checklist", {"id": "passport", "text": "Passport"}, 0) → identity "passport",
    state_key "checklist:passport". Without an id the identity is positional: "2" for the third row,
    state_key "list:2".
    A plain string item is a title-only item, as the blocks already read it.
    """
    row = {"title": item} if isinstance(item, str) else item if isinstance(item, dict) else {}
    title = first_of(row, *title_fields, limit=title_limit)
    own_id = safe_text(row.get("id"), 40) if has_text(row.get("id")) else ""
    identity = own_id or str(index)
    detail = info_line(row, detail_indent)
    gaps = unknown_fields(row, unknown)
    description = "; ".join(part for part in (
        detail.strip().lstrip("- ").strip(),
        f"unknown: {', '.join(gaps)}" if gaps else "",
    ) if part)
    return ItemCore(
        kind=kind,
        index=index,
        identity=identity,
        title=title,
        detail=detail,
        actions=_actions(row),
        state_key=f"{kind}:{identity}",
        accessibility_label=title,
        accessibility_description=description,
        export_text=export_text,
        unknown_fields=gaps,
    )


def cut_at_word(text: str, max_chars: int) -> str:
    """Text cut to at most max_chars between words, ending in "…" when cut; mirrors web cutAtWord.

    ("Rome, Paris, London and Berlin", 14) → "Rome, Paris…"; ("Host city?", 20) → "Host city?"
    """
    if len(text) <= max_chars:
        return text
    room = text[: max_chars - 1]
    match = re.search(r"\s\S*$", room)
    cut = room[: match.start()] if match and match.start() > max_chars / 2 else room
    return re.sub(r"[\s,;:.–—-]+$", "", cut) + "…"


def cell_text(value: object) -> str:
    """One table cell as Markdown text under the shared CELL_MAX rule; pipes escaped, null reads blank here
    (a plain table's written null is the unknown slot, which its renderer asks for explicitly).

    "a|b" → "a\\|b"; 12 → "12"; None → ""; a 269-character cell → itself, whole
    """
    if is_number(value):
        return fmt_num(value)
    if not isinstance(value, str):
        return ""
    text = CONTROL.sub("", value).replace("\t", " ").replace("\n", " ").strip()
    return md_escape(cut_at_word(text, CELL_MAX)).replace("|", "\\|")
