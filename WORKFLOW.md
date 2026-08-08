# Workflow Comparison: Vague vs. Precise Prompting

## Correctness

Round 1's prompt was a single vague sentence with no field list. Claude.ai
invented its own interpretation of "interview preferences" — experience
level, session duration, interviewer persona, feedback timing, and voice
mode — none of which matched the actual spec (target role, interview type,
difficulty, number of questions 3–10). It also crashed on first load: the
component used `useState`/`useMemo` without a `"use client"` directive,
which Next.js App Router requires for any interactive component. The page
returned a 500 error and never rendered.

Round 2's prompt specified the exact four fields plus a save button, listed
the project's stack and conventions (from `.cursorrules`), and stated the
App Router constraint explicitly. The output matched the spec precisely —
no invented or missing fields — included `"use client"` correctly, and ran
on the first try.

## Accessibility

Round 1 never rendered, so it has no accessibility properties to evaluate.
Round 2 included several concrete features aimed at screen reader users:
`htmlFor`/`id` pairing so labels are read together with their inputs,
`role="alert"` on validation errors so they're announced immediately
instead of requiring the user to find them, and `<fieldset>`/`<legend>`
around the radio groups so a screen reader announces the group's purpose
("Interview type, radio group") rather than isolated, context-free options.
None of this was explicitly requested beyond "accessible" in the
constraints — it followed from stating the requirement at all, which
Round 1's prompt never did.

## Edge Cases

Round 2 included boundary handling for the number-of-questions field:
rejecting values below 3, above 10, non-integers, and empty/whitespace-only
target role input — all covered by passing tests. Round 1 never reached
the point of handling input at all, since it failed to compile.

## Review Effort

Round 1 took under a minute to write but produced code that didn't run and
required a full restart — effectively zero usable output despite the
"fast" prompt. Round 2's prompt took longer to write (specifying fields,
constraints, example behavior, and a test requirement), but the resulting
code ran immediately, matched spec, and shipped with 8 passing tests
verifying the validation logic, including the exact "Mixed + 12 questions"
example scenario from the prompt. Net review time was lower for Round 2:
Round 1 would have needed a rewrite before it was usable at all.

## AI Mistake Caught

Round 1's generated code imported and used `useState`/`useMemo` without a
`"use client"` directive — a build-breaking error in Next.js App Router,
not a stylistic issue. This wasn't caught by the AI itself; it only
surfaced when the dev server was run and the page returned a 500 error.

## Takeaway

Precision didn't just improve code quality — it was the difference between
code that runs and code that doesn't. The one part precision didn't cover
was visual design, since it wasn't specified: Round 2's form is functional
and accessible but visually plain, a reminder that a precise prompt only
covers what you explicitly ask for.