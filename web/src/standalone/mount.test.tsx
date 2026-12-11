import { act, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Root } from "react-dom/client";
import { mountStandalonePage } from "./mount";

let mounted: Root | null = null;

afterEach(() => {
  if (mounted !== null) {
    act(() => mounted?.unmount());
  }
  mounted = null;
  document.body.replaceChildren();
  document.getElementById("hb-standalone-styles")?.remove();
});

function fixture(data?: string) {
  const root = document.createElement("div");
  root.id = "hb-standalone-root";
  document.body.append(root);

  if (data !== undefined) {
    const payload = document.createElement("script");
    payload.id = "hb-standalone-data";
    payload.type = "application/json";
    payload.textContent = data;
    document.body.append(payload);
  }

  return root;
}

function mount() {
  act(() => {
    mounted = mountStandalonePage(document);
  });
}

describe("standalone browser entry", () => {
  it("mounts the shared renderer with a local JSON fixture", () => {
    fixture(JSON.stringify({
      blocks: [
        { type: "text", text: "Browser fixture **ready**" },
      ],
    }));

    mount();

    expect(screen.getByText("ready").tagName).toBe("STRONG");
    expect(mounted).not.toBeNull();
    expect(
      document.querySelector("style#hb-standalone-styles"),
    ).not.toBeNull();
  });

  it("handles invalid JSON without executing it", () => {
    fixture("not valid JSON");

    mount();

    expect(screen.getByRole("note").textContent)
      .toBe("This board couldn't be drawn.");
  });

  it("handles a missing fixture payload", () => {
    fixture();

    mount();

    expect(screen.getByRole("note").textContent)
      .toBe("This board couldn't be drawn.");
  });

  it("treats markup in fixture text as text", () => {
    const root = fixture(JSON.stringify([
      { type: "text", text: "<img src=x onerror=alert(1)>" },
    ]));

    mount();

    expect(root.textContent).toContain("<img src=x");
    expect(root.querySelector("img")).toBeNull();
  });

  it("does not mount into an unrelated document", () => {
    expect(mountStandalonePage(document)).toBeNull();
    expect(
      document.getElementById("hb-standalone-styles"),
    ).toBeNull();
  });
});
