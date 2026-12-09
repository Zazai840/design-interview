# Files, audit and agent line

Fill the templates from logged answers only. Delete any template line you have no answer for.

## design/answers.md

Append-only. Ids run A1, A2, and so on.

```markdown
# Design answers

## A9 · round 3 · 2026-01-15
asked: Which colours feel like yours?
shown:
- warm paper: background #F6F3EE, text #2B2A27, accent #1F7A50
- cool night: background #0F1115, text #E6E8EE, accent #7C9CFF
- loud sunny: background #FFF4E0, text #1D1A3A, accent #C2371A
picked: warm paper
said: "the quiet green one, it reads like a notebook"
where: design/rounds/round-3.html
```

Facts use the same shape without `shown`, and an unanswered question ends `picked: open`. An answer that replaces a whole earlier one adds `supersedes: A9`. A follow-up that changes one value of it adds `refines: A9 accent`: that value now comes from the newer answer, and the rest of A9 stands.

## PRODUCT.md

Every line ends with its trace. Omit a heading with no answer.

```markdown
# Product

## Platform
## Users
## Product Purpose
## Operating Context
## Capabilities and Constraints
## Brand Commitments
## Product Principles
## Accessibility & Inclusion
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
## Components
## Do's and Don'ts

## Open
- Motion
- Icons and imagery
- Voice
```

The format calls the main accent `primary` and the page background `neutral`; keep those two names. Name other tokens by their role. The body holds only rule bullets: no introductions, no adjectives of your own. Omit a section with no rule. Open names what is undecided and gives no value.

A fact or rule the user already wrote down elsewhere (an accessibility floor, a brand sheet) may be carried with `[from <path>]` in place of an answer id.

## Trace audit

Check every bullet and token in `DESIGN.md` and every line in `PRODUCT.md`:

1. Each bullet outside Open ends in `[A#]` ids or `[from <path>]`.
2. Each id exists in `design/answers.md`, none is superseded, and no line takes from an answer a value a later one refined. Each `from` path exists and states the rule.
3. Each value and claim in the line is in what the cited answer records as picked or said. An option that was only shown does not count.
4. Each token is used by a bullet or a component, and its value is one the user picked. Each component is named by a bullet.
5. Open lines carry no value.

Report a table: line, trace, pass or fail with the reason. A failing line moves to Open with its value and token removed, or goes back to the user as a question. Never repair it by choosing a value or attaching an id yourself. Run the audit again until every row passes.

## Agent line

Add to the project's `AGENTS.md`, creating it if missing:

> Before building or changing any UI, read DESIGN.md and use its values exactly. For anything it leaves open or does not cover, ask the user before building, in one question with options and none recommended, then record the answer in design/answers.md and DESIGN.md.

Claude Code reads `CLAUDE.md`. If there is none, create one containing `@AGENTS.md`. If there is one that does not import `AGENTS.md`, add the line there too.
