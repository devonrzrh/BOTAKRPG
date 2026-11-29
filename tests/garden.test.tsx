// @vitest-environment jsdom

import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { Garden } from "../src/ui/Garden";

it("clears the neuron game from a fresh exhibit using the default training settings", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const onComplete = vi.fn();
  const onContinue = vi.fn();
  const onExperiment = vi.fn();

  function Exhibit() {
    const [completed, setCompleted] = useState(false);
    return (
      <Garden
        experiment={null}
        completed={completed}
        onExperiment={onExperiment}
        onComplete={() => {
          onComplete();
          setCompleted(true);
        }}
        onContinue={onContinue}
        onLesson={() => {}}
      />
    );
  }

  const button = (name: string) => {
    const element = Array.from(host.querySelectorAll("button")).find(
      (candidate) => candidate.textContent?.trim() === name,
    );
    if (!element) throw new Error("Missing button " + name);
    return element;
  };
  const feedback = () => host.querySelector('[role="status"]')?.textContent;

  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  try {
    act(() => root.render(<Exhibit />));
    const plot = host.querySelector("svg");
    if (!plot) throw new Error("Missing classification plot");
    vi.spyOn(plot, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 400, 400),
    );
    const mark = (clientX: number, clientY: number) =>
      act(() => {
        plot.dispatchEvent(
          new MouseEvent("click", { bubbles: true, clientX, clientY }),
        );
      });

    expect(button("Test signals").disabled).toBe(true);
    mark(40, 300);
    mark(100, 160);
    act(() => button("Train").click());
    expect(feedback()).toContain("Label at least one example of each class");
    expect(button("Test signals").disabled).toBe(true);
    expect(onComplete).not.toHaveBeenCalled();

    act(() => button("● Teal / 1").click());
    mark(360, 100);
    mark(240, 40);
    act(() => button("Train").click());
    expect(button("Test signals").disabled).toBe(false);
    expect(onComplete).not.toHaveBeenCalled();

    act(() => button("Test signals").click());
    expect(feedback()).toContain(
      "Calibration complete: 6 of 6 held-out signals matched",
    );
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onExperiment).toHaveBeenLastCalledWith(
      expect.objectContaining({
        network: expect.objectContaining({ epochs: 10 }),
        tested: true,
      }),
    );

    act(() => button("Continue investigation").click());
    expect(onContinue).toHaveBeenCalledTimes(1);
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  }
});
