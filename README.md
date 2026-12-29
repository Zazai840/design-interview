# design-interview

An agent skill that interviews you like a senior product designer. It then writes a design system that holds only your taste. Every agent that later works in the project reads that design system.

```mermaid
flowchart LR
  A[A Understand<br/>people, tasks, map, flows, values, words] --> B[B Look<br/>feel, colour, shape, motion, icons]
  B --> C[C Screens<br/>every screen, every state]
  C --> D[D Playback<br/>you do each top task]
  D --> F[design/ files]
  F -->|every line cites an answer| G[PRODUCT.md and DESIGN.md]
  G -->|one line in AGENTS.md| H[Every later agent]
```

The interview has thirteen rounds in four sittings. Each sitting takes about 30 minutes. A 6-screen app takes about 90 minutes. The UX sittings come first, because every look question is judged against the jobs and flows the interview records.

| You see | The agent never |
| --- | --- |
| Your references. Then options drawn from the values you gave, one outside them, and one in the platform's newest style, each labelled. | marks a favourite |
| A picture to click for each question | fills in a value you did not give |
| A clickable prototype. You do each top task in it. | writes a rule with no answer behind it |

Every screen in every state has your answer or is marked open. A coverage audit checks the whole grid. A builder finds no blank cell, and when it needs an open cell, it asks you first.

The interview quotes what you already said in your opening message back to you as one list. You confirm each line with a click, and a confirmed line is not asked again. Only exact values count, never a mood or a direction.

Rounds open as pre-made [Lavish](https://github.com/kunchenguid/lavish-axi) layouts when `lavish-axi` is installed. Click the mock-ups, annotate them, and press Send. Send returns your picks to the agent.

Without Lavish, a small Node script that ships with the skill serves the same page to your computer only, and it opens your browser. Click any part of a mock-up to leave a note on it. Send returns your picks and notes to the agent. If the script cannot run, the page opens as a file. The Copy answers button copies your picks for you to paste into the chat.

Anything you leave undecided is listed as open. A builder asks you before it builds on an open item.

## Example: openstream

[openstream](https://github.com/Zazai840/openstream), a Mac dictation app, before and after one interview. Its screens were rebuilt from the `DESIGN.md` that the interview wrote.

| Before | After |
| --- | --- |
| <img src="docs/openstream/home-before.png" alt="openstream Home before: beige paper theme, outlined cards, icon sidebar"> | <img src="docs/openstream/home-after.png" alt="openstream Home after: grey ground, raised white cards, a large count of words dictated today"> |
| <img src="docs/openstream/settings-before.png" alt="openstream Settings before: outlined card with thin lines between rows"> | <img src="docs/openstream/settings-after.png" alt="openstream Settings after: one raised card, no row lines, a solid Change shortcut button"> |

## Install

Run this command:

```sh
npx skills@latest add Zazai840/design-interview -g
```

Then run `/design-interview` in a project. You can also ask your agent to design a new product's look, or to redesign an existing one.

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
