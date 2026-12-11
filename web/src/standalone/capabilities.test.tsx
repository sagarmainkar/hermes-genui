import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Blocks } from "../core/Blocks";
import { readBlocksNoted } from "../core/readBlocks";
import { RenderCapabilities } from "../core/renderCapabilities";
import { StandaloneBoard } from "./StandaloneBoard";

afterEach(cleanup);

const data = [
  { type: "text", text: "Ordinary board content" },
  { type: "link", text: "Reference page", url: "https://example.com/reference" },
  { type: "image", caption: "Reference photo", url: "https://example.com/photo.jpg" },
  {
    type: "images",
    title: "Photo collection",
    images: [
      {
        url: "https://example.com/collection.jpg",
        caption: "Collection photo",
        source: "Photo credit",
      },
    ],
  },
  {
    type: "source",
    text: "Report citation",
    url: "https://example.com/report",
  },
  {
    type: "source",
    items: [
      {
        label: "Research citation",
        url: "https://example.com/research",
        accessed: "2026-12-04",
        note: "Research note",
      },
    ],
  },
  {
    type: "button",
    label: "Open external page",
    url: "https://example.com/button",
  },
];

describe("standalone external resource restrictions", () => {
  it("preserves external resource behavior in the native renderer", () => {
    const noted = readBlocksNoted(data);

    expect(noted.blocks).toHaveLength(data.length);

    const { container } = render(<Blocks blocks={noted.blocks} />);

    for (const path of ["reference", "report", "research", "button"]) {
      expect(container.querySelector(
        `a[href="https://example.com/${path}"]`
      )).not.toBeNull();
    }

    for (const path of ["photo.jpg", "collection.jpg"]) {
      expect(container.querySelector(
        `img[src="https://example.com/${path}"]`
      )).not.toBeNull();
    }

    expect(container.querySelector("a[download]")).not.toBeNull();
  });

  it("renders standalone labels without external resource elements", () => {
    const { container } = render(<StandaloneBoard data={data} />);

    expect(container.querySelector("a, img, [download]")).toBeNull();

    for (const label of [
      "Ordinary board content",
      "Reference page",
      "Reference photo",
      "Photo collection",
      "Collection photo",
      "Photo credit",
      "Report citation",
      "Research citation",
      "2026-12-04",
      "Research note",
      "Open external page",
    ]) {
      expect(container.textContent).toContain(label);
    }

    expect(container.textContent).toContain("link unavailable");
    expect(container.textContent).toContain("Image unavailable");
    expect(container.textContent).toContain("Images unavailable");
    expect(container.querySelector(".hb-block-failed")).toBeNull();
  });

  it("does not inherit external resource permission from an outer provider", () => {
    const { container } = render(
      <RenderCapabilities.Provider value={{ externalResources: true, trackerManagement: true, chatActions: true }}>
        <StandaloneBoard data={data} />
      </RenderCapabilities.Provider>
    );

    expect(container.querySelector("a, img, [download]")).toBeNull();
    expect(container.textContent).toContain("Reference photo");
  });
});
