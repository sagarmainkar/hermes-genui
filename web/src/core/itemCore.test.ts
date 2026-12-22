// The shared item contract, web half: the same cases blocks/core.py is pinned by, so the halves agree.
import { describe, expect, it } from "vitest";
import { itemCore, unknownFields, unknownKind } from "./itemCore";

describe("itemCore", () => {
  it("unknown is not absence and zero is not unknown", () => {
    expect(unknownKind({}, "value")).toBe("absent");
    expect(unknownKind({ value: null }, "value")).toBe("null");
    expect(unknownKind({ value: " Unknown " }, "value")).toBe("unknown");
    expect(unknownKind({ value: 0 }, "value")).toBe("known");
    expect(unknownFields({ value: null, price: 0 }, ["value", "price", "rating"])).toEqual(["value"]);
  });

  it("identity, state key, actions and words for a checklist item", () => {
    const found = itemCore(
      "checklist",
      { id: "passport", text: "Passport", owner: null, run: "Book the appointment" },
      0,
      { titleFields: ["text", "title"], detail: "Renew before June", unknown: ["owner"] },
    );
    expect(found.identity).toBe("passport");
    expect(found.stateKey).toBe("checklist:passport");
    expect(found.title).toBe("Passport");
    expect(found.actions).toEqual([{ label: "Passport", run: "Book the appointment" }]);
    expect(found.accessibilityLabel).toBe("Passport");
    expect(found.accessibilityDescription).toBe("Renew before June; unknown: owner");
    expect(found.unknownFields).toEqual(["owner"]);
  });

  it("without an id the identity is positional, like today's ticks", () => {
    const found = itemCore("checklist", { text: "Charger" }, 2, { titleFields: ["text", "title"] });
    expect(found.identity).toBe("2");
    expect(found.stateKey).toBe("checklist:2");
  });

  it("a tile's ask is an action, distinct from run", () => {
    const found = itemCore("tiles", { title: "Kyoto", ask: "Plan Kyoto" }, 0, { titleFields: ["title"] });
    expect(found.actions).toEqual([{ label: "Kyoto", ask: "Plan Kyoto" }]);
  });
});
