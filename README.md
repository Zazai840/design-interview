# design-interview

An agent skill that interviews you the way a senior product designer would, then writes a design system holding only your taste. Every agent that later works in the project reads it.

```mermaid
flowchart LR
  A[A Understand<br/>people, tasks, map, flows, values, words] --> B[B Look<br/>feel, colour, shape, motion, icons]
  B --> C[C Screens<br/>every screen, every state]
  C --> D[D Playback<br/>you do each top task]
  D --> F[design/ files]
  F -->|every line cites an answer| G[PRODUCT.md and DESIGN.md]
  G -->|one line in AGENTS.md| H[Every later agent]
```

Thirteen rounds in four sittings of about 30 minutes; a 6-screen app takes about 90 minutes. UX comes first because every look question is judged against the jobs and flows it records.

| You see | The agent never |
| --- | --- |
| Your references, then options drawn from the values you gave, one outside them, one in the platform's newest style, each labelled | marks a favourite |
| A picture to click for each question | fills in a value you did not give |
| A clickable prototype where you do each top task | writes a rule with no answer behind it |

Every screen in every state has your answer or is marked open. A coverage audit checks the whole grid, so a builder meets no blank cell and asks you before building on an open one.

What you already said in your opening message is quoted back in one list for a click, then not asked again; only exact values count, never a mood or a direction.

Rounds open as pre-made [Lavish](https://github.com/kunchenguid/lavish-axi) layouts when `lavish-axi` is installed: click the mock-ups, annotate them, and Send returns your picks to the agent. Without Lavish, a small Node script that ships with the skill serves the same page on your computer only and opens your browser: click any part of a mock-up to leave a note on it, and Send returns your picks and notes to the agent. If it cannot run, the page opens as a file and the Copy answers button hands them over.

Anything you did not decide is listed as open. A builder that needs it asks you first.

## Example: openstream

[openstream](https://github.com/Zazai840/openstream), a Mac dictation app, before and after one interview. Its screens were then rebuilt from the `DESIGN.md` it wrote.

| Before | After |
| --- | --- |
| <img src="docs/openstream/home-before.png" alt="openstream Home before: beige paper theme, outlined cards, icon sidebar"> | <img src="docs/openstream/home-after.png" alt="openstream Home after: grey ground, raised white cards, a large count of words dictated today"> |
| <img src="docs/openstream/settings-before.png" alt="openstream Settings before: outlined card with thin lines between rows"> | <img src="docs/openstream/settings-after.png" alt="openstream Settings after: one raised card, no row lines, a solid Change shortcut button"> |

## Install

```sh
npx skills@latest add Zazai840/design-interview -g
```

Then, in a project, run `/design-interview`, or ask your agent to design a new product's look or redesign an existing one.

## What it writes in your project

| File | Holds |
| --- | --- |
| `PRODUCT.md` | users, jobs, top tasks, measures, context, principles |
| `DESIGN.md` | tokens (colour, type, shape, motion, icons) and rules in the [DESIGN.md format](https://github.com/google-labs-code/design.md), plus what is still open |
| `design/flows.md` | each top task as steps, and first run, permissions, undo |
| `design/screens/<screen>.md` | each screen's goal, order, sizes, interaction and every state |
| `design/words.md` | voice, glossary, formats, button, empty and error wording |
| `design/answers.md` | each set of options shown, your pick and your words |
| `AGENTS.md` | the line that sends agents to these files |

The skill is in [`skills/design-interview/`](skills/design-interview/).

The list of slop signs in `slop.md` is based on ideas from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0).
