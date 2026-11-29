// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { PuzzleScreen } from "../src/ui/PuzzleScreen";
import raw from "../src/generated/content.json";
import {
  validateContent,
  type Activity,
  type Quest,
} from "../src/content/schema";
import { completeActivity, initialSave, parseSave } from "../src/game/state";
import { rewardPuzzle } from "../src/game/puzzleProgress";
import {
  createPuzzle,
  puzzleCommand,
  puzzleConfigSchema,
  puzzleProgramCall,
  type PuzzleCommand,
} from "../src/game/puzzles";
const content = validateContent(raw);
const activity = content.entities.find(
  (e): e is Activity => e.type === "activity" && e.id === "puzzle-stack-buffer",
)!;

it("awards first puzzle completion once and separates hints from mastery", () => {
  const start = initialSave();
  const assisted = rewardPuzzle(start, activity, content, true);
  expect(assisted.character.xp).toBe(start.character.xp + 25);
  expect(assisted.completed).toContain(activity.id);
  expect(assisted.mastery[activity.lesson]).toBeUndefined();
  const replay = rewardPuzzle(assisted, activity, content, false);
  expect(replay.character.xp).toBe(assisted.character.xp);
  expect(replay.mastery[activity.lesson].evidence).toEqual([
    `puzzle-${activity.id}`,
  ]);
  expect(rewardPuzzle(replay, activity, content, false)).toEqual(replay);
  expect(parseSave(JSON.parse(JSON.stringify(replay)), content)).toEqual(
    replay,
  );
});

it("accepts either feasible power plan and rejects packed or impossible boards", () => {
  const activity = content.entities.find(
    (entity) =>
      entity.type === "activity" && entity.id === "puzzle-emergency-load",
  );
  if (activity?.type !== "activity" || activity.puzzle?.kind !== "allocation")
    throw new Error("Missing power plan");
  const config = activity.puzzle;
  const state = createPuzzle(config);
  expect(
    puzzleCommand(state, { type: "submit", selection: [1, 2, 3] }).solved,
  ).toBe(true);
  expect(
    puzzleCommand(state, { type: "submit", selection: [2, 4, 5] }).solved,
  ).toBe(false);
  expect(
    puzzleCommand(state, { type: "submit", selection: [4, 4] }).moves,
  ).toBe(0);
  expect(puzzleConfigSchema.safeParse({ ...config, capacity: 5 }).success).toBe(
    false,
  );
  expect(
    puzzleConfigSchema.safeParse({ ...config, loads: config.loads.slice(1) })
      .success,
  ).toBe(false);
});

it("restores in-progress commands and rejects incompatible imports", () => {
  const save = initialSave();
  save.puzzleRuns[activity.id] = {
    commands: [{ type: "push" }, { type: "push" }],
    assisted: true,
  };
  const restored = parseSave(JSON.parse(JSON.stringify(save)), content);
  const run = restored.puzzleRuns[activity.id];
  const state = run.commands.reduce(
    (s, c) => puzzleCommand(s, c),
    createPuzzle(activity.puzzle!),
  );
  expect(state.buffer).toEqual([1, 2]);
  expect(run.assisted).toBe(true);
  expect(() =>
    parseSave({ ...save, puzzleRuns: { missing: run } }, content),
  ).toThrow(/unknown puzzle/);
  expect(() =>
    parseSave(
      {
        ...save,
        puzzleRuns: {
          [activity.id]: {
            commands: [{ type: "swap", index: 0 }],
            assisted: false,
          },
        },
      },
      content,
    ),
  ).toThrow(/Invalid puzzle command/);
  expect(save.puzzleRuns[activity.id]).toEqual(run);
  const { puzzleRuns: _ignored, ...legacy } = save;
  expect(parseSave(legacy, content).puzzleRuns).toEqual({});
});

describe("authored puzzle activities", () => {
  const transfer = (
    count: number,
    from = 0,
    to = 2,
    spare = 1,
  ): PuzzleCommand[] =>
    count === 0
      ? []
      : [
          ...transfer(count - 1, from, spare, to),
          { type: "transfer", from, to },
          ...transfer(count - 1, spare, to, from),
        ];
  const solutions: Record<string, PuzzleCommand[]> = {
    "evidence-chain": [0, 2, 1, 3].map((index) => ({ type: "swap", index })),
    "reserve-plan": [0, 2, 1].map((index) => ({ type: "swap", index })),
    "depot-search": [3, 1, 2].map((index) => ({ type: "probe", index })),
    "policy-stress-test": [4, 5, 6].map((node) => ({ type: "move", node })),
    "puzzle-signal-confidence": [0, 1, 2, 1].map((index) => ({
      type: "swap",
      index,
    })),
    "puzzle-signal-index": [3, 1, 2].map((index) => ({ type: "probe", index })),
    "puzzle-search-archive": [3, 5].map((index) => ({ type: "probe", index })),
    "puzzle-search-cold-storage": [7, 3, 1, 2].map((index) => ({
      type: "probe",
      index,
    })),
    "puzzle-hanoi-lock": transfer(3),
    "puzzle-hanoi-vault": transfer(4),
    "puzzle-stack-buffer": [
      "push",
      "push",
      "pop",
      "pop",
      "push",
      "push",
      "pop",
      "pop",
    ].map((type) => ({ type }) as PuzzleCommand),
    "puzzle-queue-relay": [
      "rotate",
      "rotate",
      "dispatch",
      "dispatch",
      "dispatch",
      "dispatch",
    ].map((type) => ({ type }) as PuzzleCommand),
    "puzzle-sort-log": [0, 2, 3, 1, 2, 1, 0].map((index) => ({
      type: "swap",
      index,
    })),
    "puzzle-route-packet": [3, 4, 5, 6].map((node) => ({ type: "move", node })),
    "puzzle-stack-nested": [
      "push",
      "push",
      "push",
      "pop",
      "pop",
      "push",
      "pop",
      "push",
      "push",
      "pop",
      "pop",
      "pop",
    ].map((type) => ({ type }) as PuzzleCommand),
    "puzzle-queue-interleave": [
      "rotate",
      "rotate",
      "dispatch",
      "rotate",
      "rotate",
      "dispatch",
      "rotate",
      "rotate",
      "dispatch",
      "dispatch",
      "dispatch",
    ].map((type) => ({ type }) as PuzzleCommand),
    "puzzle-sort-duplicates": [0, 2, 1, 0, 3, 2, 4, 3, 2].map((index) => ({
      type: "swap",
      index,
    })),
    "puzzle-route-detour": [3, 2, 5, 6].map((node) => ({ type: "move", node })),
    "puzzle-courier-contacts": [0, 2, 1, 3, 2].map((index) => ({
      type: "swap",
      index,
    })),
    "puzzle-courier-receipt": [5, 8, 9, 10].map((index) => ({
      type: "probe",
      index,
    })),
    "puzzle-courier-handoff": [3, 5, 6].map((node) => ({
      type: "move",
      node,
    })),
    "puzzle-courier-alibi": [
      { type: "submit", selection: [1, 2] },
      { type: "submit", selection: [4, 2] },
    ],
    "puzzle-emergency-load": [
      { type: "submit", selection: [5] },
      { type: "submit", selection: [2, 4] },
    ],
  };
  const puzzles = content.entities.flatMap((activity) =>
    activity.type === "activity" &&
    activity.template === "puzzle" &&
    activity.puzzle
      ? [{ id: activity.id, activity, config: activity.puzzle }]
      : [],
  );
  const campaignOnly = [
    "evidence-chain",
    "reserve-plan",
    "depot-search",
    "policy-stress-test",
  ];

  it("provides a solution fixture for every shipped puzzle", () => {
    expect(Object.keys(solutions).sort()).toEqual(
      puzzles.map(({ id }) => id).sort(),
    );
  });

  it.each(puzzles)(
    "resumes and completes $id with one-time rewards",
    ({ id, activity, config }) => {
      const commands = solutions[id];
      let save = initialSave();
      if (id === "evidence-chain") {
        save.story.caseAccepted = true;
        for (const quest of content.entities) {
          if (quest.type === "quest" && quest.kind === "branch") {
            for (const objective of quest.objectives)
              save = completeActivity(save, objective);
          }
        }
      }
      save.puzzleRuns[id] = {
        commands: commands.slice(0, -1),
        assisted: false,
      };
      const restored = parseSave(JSON.parse(JSON.stringify(save)), content);
      expect(restored.puzzleRuns[id]).toEqual(save.puzzleRuns[id]);

      const pending = restored.puzzleRuns[id].commands.reduce(
        puzzleCommand,
        createPuzzle(config),
      );
      expect(pending.solved).toBe(false);
      const finalCommand = commands[commands.length - 1];
      const solved = puzzleCommand(pending, finalCommand);
      expect(solved.solved, solved.message).toBe(true);
      expect(solved.moves).toBe(commands.length);
      expect(puzzleCommand(solved, finalCommand).moves).toBe(solved.moves);

      expect(
        content.entities.some(
          (e) => e.id === activity.lesson && e.type === "lesson",
        ),
      ).toBe(true);

      const quests = content.entities.filter(
        (e): e is Quest => e.type === "quest" && e.objectives.includes(id),
      );
      expect(quests.length).toBeGreaterThan(0);
      const cases = quests.filter((quest) => quest.kind === "case");
      const caseCount = campaignOnly.includes(id) ? 0 : 1;
      expect(cases).toHaveLength(caseCount);
      restored.puzzleRuns[id].commands.push(finalCommand);
      const rewarded = rewardPuzzle(restored, activity, content, false);
      expect(rewarded.completed).toContain(id);
      expect(rewarded.mastery[activity.lesson].evidence).toEqual([
        `puzzle-${id}`,
      ]);
      expect(rewarded.claimed).toEqual(cases.map((quest) => quest.id));
      expect(rewarded.character.xp).toBe(save.character.xp + caseCount * 25);
      expect(rewarded.supply.tokens).toBe(save.supply.tokens + 1);
      const reloaded = parseSave(JSON.parse(JSON.stringify(rewarded)), content);
      expect(reloaded).toEqual(rewarded);
      expect(rewardPuzzle(reloaded, activity, content, false)).toEqual(
        reloaded,
      );
    },
  );

  it.each(puzzles)(
    "completes $id using its on-screen controls",
    ({ id, activity, config }) => {
      const host = document.createElement("div");
      const root = createRoot(host);
      const onRun = vi.fn();
      const onComplete = vi.fn();
      const onContinue = vi.fn();
      const click = (control: HTMLElement | undefined | null) => {
        expect(control, id).toBeTruthy();
        expect(control).toHaveProperty("disabled", false);
        act(() => control!.click());
      };
      const button = (name: string | RegExp) =>
        Array.from(host.querySelectorAll("button")).find((element) => {
          const label =
            element.getAttribute("aria-label") ?? element.textContent!.trim();
          return typeof name === "string" ? name === label : name.test(label);
        });

      vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
      try {
        act(() =>
          root.render(
            createElement(PuzzleScreen, {
              activity,
              completed: false,
              onRun,
              onComplete,
              onContinue,
              onProgramChange: vi.fn(),
              onLesson: vi.fn(),
            }),
          ),
        );
        const commands = solutions[id];
        for (const command of commands) {
          switch (command.type) {
            case "push":
              click(button("Push next"));
              break;
            case "pop":
              click(button("Pop top"));
              break;
            case "rotate":
              click(button("Rotate front to back"));
              break;
            case "dispatch":
              click(button("Dispatch front"));
              break;
            case "swap":
              click(
                button(
                  "Swap positions " +
                    (command.index + 1) +
                    " and " +
                    (command.index + 2),
                ),
              );
              break;
            case "probe":
              click(button("Probe slot " + (command.index + 1)));
              break;
            case "move": {
              const node =
                config.labels?.[config.values.indexOf(command.node)] ??
                String(command.node);
              click(button(node));
              break;
            }
            case "transfer":
              click(button(new RegExp("^Peg " + (command.from + 1) + ":")));
              click(button(new RegExp("^Peg " + (command.to + 1) + ":")));
              break;
            case "submit": {
              const choices = host.querySelectorAll<HTMLInputElement>(
                "input[type=checkbox]",
              );
              choices.forEach((choice, index) => {
                if (
                  choice.checked !==
                  command.selection.includes(config.values[index])
                )
                  click(choice);
              });
              click(
                button(
                  config.kind === "deduction"
                    ? "File evidence"
                    : "Submit power plan",
                ),
              );
              break;
            }
          }
        }
        const run = onRun.mock.lastCall?.[0];
        expect(run.commands).toHaveLength(commands.length);
        expect(
          run.commands.reduce(puzzleCommand, createPuzzle(config)).solved,
        ).toBe(true);
        expect(onComplete).toHaveBeenCalledExactlyOnceWith(false);
        click(button("Continue"));
        expect(onContinue).toHaveBeenCalledTimes(1);
      } finally {
        act(() => root.unmount());
        vi.unstubAllGlobals();
      }
    },
  );

  const programmable = puzzles.flatMap(({ id, config }) =>
    config.program ? [{ id, config, program: config.program }] : [],
  );

  it.each(programmable)(
    "replays the manual solution through the program API for $id",
    ({ id, config, program }) => {
      const initial = createPuzzle(config);
      const commands = solutions[id];
      let state = initial;
      for (const command of commands) {
        let result;
        switch (command.type) {
          case "swap":
            result = puzzleProgramCall(state, program, "swap", [
              command.index + 1,
            ]);
            break;
          case "probe":
            result = puzzleProgramCall(state, program, "probe", [
              command.index + 1,
            ]);
            break;
          case "move":
            result = puzzleProgramCall(state, program, "move_to", [
              command.node,
            ]);
            break;
          default:
            throw new Error(`No program call for ${command.type} in ${id}`);
        }
        expect(result.command).toEqual(command);
        state = puzzleCommand(state, result.command!);
      }
      expect(state.solved).toBe(true);
      expect(state).toEqual(commands.reduce(puzzleCommand, initial));
    },
  );
});
