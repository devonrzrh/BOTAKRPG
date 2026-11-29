// @vitest-environment jsdom

import { expect, it, vi } from "vitest";
import html from "../index.html?raw";

it("opens the recovery dialog only for uncaught exceptions and game module failures", () => {
  const frame = document.body.appendChild(document.createElement("iframe"));
  const page = frame.contentWindow!;
  try {
    page.document.body.innerHTML = new DOMParser().parseFromString(
      html,
      "text/html",
    ).body.innerHTML;
    const dialog = page.document.querySelector("dialog")!;
    dialog.showModal = vi.fn(() => {
      dialog.open = true;
    });
    const script = dialog.nextElementSibling!.textContent!;
    new Function("window", "document", script)(page, page.document);

    const stylesheet = page.document.body.appendChild(page.document.createElement("link"));
    stylesheet.dispatchEvent(new Event("error"));
    expect(dialog.open).toBe(false);

    page.dispatchEvent(new ErrorEvent("error"));
    expect(dialog.open).toBe(true);
    page.dispatchEvent(new Event("unhandledrejection"));
    expect(dialog.showModal).toHaveBeenCalledTimes(1);
    expect(dialog.dispatchEvent(new Event("cancel", { cancelable: true }))).toBe(false);

    dialog.open = false;
    page.dispatchEvent(new Event("unhandledrejection"));
    expect(dialog.open).toBe(true);

    dialog.open = false;
    page.document.querySelector('script[type="module"]')!.dispatchEvent(new Event("error"));
    expect(dialog.open).toBe(true);
  } finally {
    frame.remove();
  }
});
