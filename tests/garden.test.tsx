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
    const getScreenCTM = vi.fn(() => ({
      inverse: () => ({ a: 2, d: 2, e: -40, f: -60 }),
    }));
    Object.defineProperty(plot, "getScreenCTM", { value: getScreenCTM });
    vi.stubGlobal(
      "DOMPoint",
      class {
        constructor(
          public x: number,
          public y: number,
        ) {}
        matrixTransform(matrix: {
          a: number;
          d: number;
          e: number;
          f: number;
        }) {
          return {
            x: this.x * matrix.a + matrix.e,
            y: this.y * matrix.d + matrix.f,
          };
        }
      },
    );
    const mark = (clientX: number, clientY: number) =>
      act(() => {
        plot.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            clientX: clientX / 2 + 20,
            clientY: clientY / 2 + 30,
          }),
        );
      });

    expect(button("Test signals").disabled).toBe(true);
    mark(-20, 200);
    expect(plot.querySelectorAll("circle")).toHaveLength(0);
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
        samples: [
          { x: -0.8, y: -0.5, label: 0 },
          { x: -0.5, y: 0.2, label: 0 },
          { x: 0.8, y: 0.5, label: 1 },
          { x: 0.2, y: 0.8, label: 1 },
        ],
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
