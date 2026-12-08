// One-Shot TypeScript Prompt Formula — entry program (program/v1).
// Writes the reusable prompt formula to /output/entry.txt for the judge.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'You are a senior staff TypeScript engineer. Build [APP] in a single pass: [FEATURE] for [USERS] on [STACK]. Non-negotiable: strict mode on; every value typed — no `any`, `as any`, `unknown` casts, `@ts-ignore`, `@ts-expect-error`, or non-null assertions. Model every failure as a Result<T, E> or discriminated union; never throw across a boundary; each error path returns a user-facing message and a log line. Tests first: unit tests for [EDGE CASES], one integration test per public flow; `npm test` stays green. Non-negotiable ship gate: `npm run build && npm run lint && npm test` must pass with zero warnings — fix the code, never weaken the config. Verify before shipping: run the app end-to-end against [ACCEPTANCE CRITERIA] and paste the full build, lint and test output plus a screenshot or curl transcript as proof. If anything is ambiguous, pick the safest typed option, note the assumption in one line, and ship — one prompt, zero follow-ups.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
