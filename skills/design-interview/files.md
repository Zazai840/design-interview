# Files, audits and agent line

Fill the templates from logged answers only. Delete any template line or section you have no answer for. `PRODUCT.md` and `DESIGN.md` sit at the project root; everything else sits in `design/`. A frontmatter token takes its trace as a trailing YAML comment, such as `primary: "#1F7A50" # [A9]`. Every line outside Open ends in a trace: `[A#]` answer ids, or `[from <path>]` for a rule the user already wrote down elsewhere.

## design/answers.md

Append-only. Ids run A1, A2, and so on. The first section, `## Prompt`, holds everything the user wrote before round 1 word for word, saved once and never edited; it takes no id. A question it answers is logged as an ordinary answer with no `shown`, a `said` quote copied from the prompt and a `from prompt: yes` line.

```markdown
# Design answers

## A9 · round 8 · 2026-01-15
asked: Which colours feel like yours?
shown:
- warm paper: background #F6F3EE, text #2B2A27, accent #1F7A50
- cool night: background #0F1115, text #E6E8EE, accent #7C9CFF
- Liquid Glass, Apple 2025: background #EEF1F6, text #1B1D22, accent #0A84FF
expresses: A14, A15 (warm paper, cool night); outside values (Liquid Glass)
picked: warm paper
said: "the quiet green one, it reads like a notebook"
where: design/rounds/round-8.html (or "chat" when no page was built)
```

```markdown
## A10 · round 8 · 2026-01-15
asked: Which accent colour?
picked: #1F7A50
said: "accent #1F7A50"
from prompt: yes
```

`expresses:` names the value answers an option was drawn from, set by the agent, not the user. Facts use the same shape without `shown`, and an unanswered question ends `picked: open`. An answer that replaces a whole earlier one adds `supersedes: A9`. A follow-up that changes one value adds `refines: A9 accent`: that value now comes from the newer answer, and the rest of A9 stands.

## PRODUCT.md

Omit a heading with no answer.

```markdown
# Product

## Platform
## Users
## Jobs
- When an invoice is overdue, I want to see who owes me, so I can chase them. [A3]
## Top tasks
1. Send an invoice [A8]
## Measures
- Send an invoice in under two minutes without help. [A9]
## Values
- Private: it feels quiet, never flashy. [A14, A15]
## Product Purpose
## Operating Context
## Capabilities and Constraints
## Brand Commitments
## Product Principles
## Accessibility & Inclusion
```

## design/flows.md

One section per top task, steps in order, each naming its screen from the map.

```markdown
# Flows

## Send an invoice [A8]
1. Home: tap New invoice → New invoice [A12]
2. New invoice: fill client, items; Send is the one main action [A13]
3. If the client has no email: Add email inline, then back to step 2 [A14]
4. New invoice, Sent state: confirmation, Undo for ten seconds [A15]
```

First run, return visit, permissions, notifications, destructive actions and AI steps each get a section.

## design/screens/<screen>.md

One file per screen, from the pattern's answers and the user's differences. Every state has a line, and a state's row cites an answer about that state.

```markdown
# Invoice list

Pattern: List [A20]. Differs: filter row above the list [A21]
Goal and main action: find an invoice; New invoice [A22]
Order: filter, list, total [A23]
Sizes: phone stacks the total under the list; wide shows it right [A24]
Interaction: row press opens; arrow keys move focus; Delete asks to undo [A25]

| State | Answer |
| --- | --- |
| ideal | A22 |
| first use | A26 |
| no results | A32 |
| loading | A27 |
| partial | open |
| error | A28 |
| offline | A29 |
| done | n/a: no end state [A30] |
| no access | A31 |
```

## design/words.md

```markdown
# Words

Voice: plain, short, warm [A40]
Glossary: invoice, never bill [A41]
Formats: 12 Jan 2026; £1,200.50 [A42]
Button: "Send invoice" [A43]
Empty: "No invoices yet. Add your first." [A44]
Error: "Couldn't send. Check the email address and try again." [A45]
```

## DESIGN.md

The [DESIGN.md format](https://github.com/google-labs-code/design.md): tokens in the frontmatter, then these sections in this order, then Open.

```markdown
---
name: <product>
colors:
  primary: "#1F7A50"
  neutral: "#F6F3EE"
  on-neutral: "#2B2A27"
typography:
  body:
    fontFamily: <picked family>
    fontSize: <picked size>
rounded:
  md: 14px
spacing:
  md: 16px
motion:
  duration-fast: 150ms
  reduced: fade
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.md}"
---

## Overview
- It reads like a notebook: calm, never urgent. [A5, A9]

## Colors
- One action per screen uses {colors.primary}. [A9, A10]

## Typography
## Layout
## Elevation & Depth
## Shapes
## Motion
## Icons and Imagery
## Components
## Do's and Don'ts

## Open
- Sound
```

The format calls the main accent `primary` and the page background `neutral`; keep those two names. Name other tokens by their role. The body holds only rule bullets: no introductions, no adjectives of your own. Open names what is undecided and gives no value.

## Trace audit

Check every bullet and token in `DESIGN.md`, every line in `PRODUCT.md`, `design/flows.md`, `design/words.md` and each `design/screens/` file:

1. Each line outside Open ends in `[A#]` ids or `[from <path>]`.
2. Each id exists in `design/answers.md`, none is superseded, and no line takes from an answer a value a later one refined. Each `from` path exists and states the rule.
3. Each value and claim in the line is in what the cited answer records as picked or said. An option that was only shown does not count, and neither does an `expresses:` label or a [values.md](values.md) row: only a picked value or said words can be cited.
4. Each token is used by a bullet or a component, and its value is one the user picked. Each component is named by a bullet.
5. Open lines carry no value.
6. For an answer with `from prompt: yes`, the `said` quote appears word for word in `## Prompt`, and each picked value appears in that quote. A quote that is not there, or a value the quote does not name, fails the answer and every line citing it.

## Coverage audit

0. A prompt answer counts like any other answer in the checks below.
1. Every screen in the map has a `design/screens/<screen>.md`, and every state row holds an answer id, "n/a" with a reason, or "open".
2. Every step of every flow names a screen that exists.
3. Every noun from round 3 appears on at least one screen.
4. Every top task has a flow and a measure.
5. Every token in `DESIGN.md` is used by a bullet or a component.

Report one table: line or cell, trace, pass or fail with the reason. A failing line moves to Open with its value removed, or goes back to the user as a question. Repair a gap by asking, never by choosing a value or attaching an id yourself. Run both audits again until every row passes.

## Slop check

Run the slop check in [slop.md](slop.md) on the prototype or, once they exist, the built screens. It finds only: each row is a sign, its screen and the `DESIGN.md` line it contradicts or the gap, and each fix is a `DESIGN.md` value the user gave or a question to them.

## Agent line

Add to the project's `AGENTS.md`, creating it if missing:

> Before building or changing any UI, read DESIGN.md, PRODUCT.md and the design/ files for the screen, and use their values exactly. For anything they leave open or do not cover, ask the user before building, in one question with options and none recommended, then record the answer in design/answers.md and the file it changes.

Claude Code reads `CLAUDE.md`. If there is none, create one containing `@AGENTS.md`. If there is one that does not import `AGENTS.md`, add the line there too.
