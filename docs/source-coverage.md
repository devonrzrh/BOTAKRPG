# Source curriculum coverage

The Stage 3 chapter snapshot uses the Markdown from `SkibidiRizzBOTAKgroup` at `e524e53`. The source archive contains **404 files** in `public/materials/`, with SHA-256 checksums in `content/source-manifest.json`.

## Playable coverage

| Volume | Chapters | Encounter sequence | Branch boss |
| --- | --- | --- | --- |
| Algorithms | 11: Python, algorithms, sorting, searching/Big-O, recursion, complexity, graph search/routing, greedy optimization, dynamic programming, inventory/uncertainty, sequential decisions | Maze, then `encounter-source-alg-00` through `encounter-source-alg-10` | Route Warden |
| Data structures | 10: introduction, linear structures, arrays, linked lists, stacks, queues, nonlinear structures, trees, graphs, versioning | Sentinel, then `encounter-source-ds-01` through `encounter-source-ds-10` | Archive Keeper |
| Connectionist AI | 10: introduction, neural architectures, applications, activations, time series, probabilistic forecasts, online learning, recommendations, reinforcement learning, training/optimization | Perceptron lab, then `encounter-source-ai-01` through `encounter-source-ai-10` | Signal Mimic |

All chapter prose, examples, diagrams and practice exercises remain in their books. Prerequisites recommend a reading sequence without locking books. The quest screen shows each branch's progress and next activity, followed by its clue. Branches can be pursued in any order; their bosses gate the final ECHO-7 encounter. These three implemented curriculum branches coexist with the separate five-questline expansion proposal in `story-and-enemies.md`.

The Stage 3 test bank contributes **86 battle questions** (40 true/false and 46 multiple choice, including two select-all questions). Each references a lesson for review and mastery. The test-bank book includes all 103 numbered questions, their explanations and model answers, and the optional final mission practice. Use personal notes to answer and self-assess written exercises. The book also links the supplied Stage 3 interactive PDF.

The module guide contains the supplied outline and links all 31 chapters. Peer reviews are available in the source archive. The archive includes the original diagrams, and the book requests their light color scheme for contrast. Reduced motion uses still editions under `public/materials-still/`.

## Editorial changes in the game edition

Original downloads remain unchanged. The playable edition corrects the sorting table's random-order count to nine comparisons/four swaps, fixes binary-search midpoint parentheses and floor division, removes the stale planned-versioning statement, corrects the infinite-width calibration example and clarifies PPO objective clipping. Reading notes explain Python lists versus typed arrays, input signs and weights, ReLU's derivative convention, inventory positions versus order quantities, and PyTorch setup/validation averaging. These address concrete review issues; this is not a claim that every source passage has undergone a fresh academic review.

The Stage 3 Word edition supplies the test-bank text, and the objective answer key was checked against the interactive PDF. The playable bank is committed as Markdown.

General Python examples are reading material; the maze worker exposes its existing bounded maze API. Examples requiring PyTorch, external datasets or additional libraries require a suitable external Python environment. No new arbitrary-code execution path was added.

## Saves and refresh

Chapter IDs and bank IDs are stable. Existing bookmarks, notes, mastery and rewards keep their IDs. Save format 5 marks `curriculumVersion: 3` and requires all five branches before ECHO-7. Format 6 preserves that progress, records the final ECHO-7 outcome, and adds the evidence-chain step. Previously completed finales remain closed; migrated activities receive no repeated rewards. Imports still validate before replacing the existing save.

Run `npm run source:import` to refresh the chapters, archive, still diagrams, manifest and authored encounters from `Source/`. Manage the Stage 3 bank in `content/source/test-bank.md` and its interactive PDF in `public/`. `npm run content` validates Markdown and references. Ordinary builds use the committed snapshot.

Subject folders currently use `1_Algorithm`, `2_Data-Structures`, and `3_Connectionist-AI`. Import discovery accepts numbered subject folders and the former names, including the old AI spelling. Legacy links in the module outline are remapped in the playable edition. Lesson IDs, quest IDs, and prerequisites stay stable. Source chapter contents links target numbered headings in both reader modes; unique pre-numbering fragments are repaired without changing original downloads. Obsolete archive files are removed only when owned by the previous manifest.
