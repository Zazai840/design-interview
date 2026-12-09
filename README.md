# design-interview

An agent skill that interviews you the way a senior product designer would, then writes a design system holding only your taste. Every agent that later works in the project reads it.

```mermaid
flowchart LR
  P[1 Product] --> F[2 Feel] --> C[3 Colour and type] --> S[4 Shape and density] --> B[5 Playback preview]
  B --> A[design/answers.md]
  A -->|every rule cites an answer| D[DESIGN.md and PRODUCT.md]
  D -->|one line in AGENTS.md| G[Every later agent]
```

| You see | The agent never |
| --- | --- |
| Your references, then options spread far apart | marks a favourite |
| One visual page per round, about 15 minutes in all | fills in a value you did not give |
| A playable preview to confirm | writes a rule with no answer behind it |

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
| `PRODUCT.md` | users, purpose, context, principles |
| `DESIGN.md` | tokens and rules in the [DESIGN.md format](https://github.com/google-labs-code/design.md), plus what is still open |
| `design/answers.md` | each set of options shown, your pick and your words |
| `AGENTS.md` | the line that sends agents to `DESIGN.md` |

The skill is in [`skills/design-interview/`](skills/design-interview/).
