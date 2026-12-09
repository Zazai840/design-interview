---
name: design-interview
description: Interview the user like a senior product designer and write a design system that holds only their taste, in PRODUCT.md, DESIGN.md and an answer log every rule cites. Use for a new product's look, a whole redesign, or /design-interview.
---

# Design interview

Sit with the user as a senior product designer would: learn the product first, then the taste, and write down only what they gave you. Their picks and words are the design system. Your preferences are not part of it.

Each project gets its own interview. The core interview is five rounds, about 15 minutes: product, feel, colour and type, shape and density, playback. Motion, icons and imagery, and voice stay open unless the user raises them.

## Rules that hold in every round

- **No favourite.** A question about taste marks no option as recommended, preselects nothing and praises no pick. Say which line the options spread along ("quiet to loud"), then wait.
- **References first.** Show what comes from the user's own references (and the project's current look, if it has one), then your options, spread far apart, with "None of these" and a field for why.
- **Log every set shown.** As soon as a round is answered, and before the next, write each option's exact values beside the pick and the user's words, as the answer log in [files.md](files.md) sets out. An interrupted interview resumes from the log and the round pages.
- **Words are not values.** "Greener" or "a bit rounder" is a direction: show candidates for it and log the one they pick.
- **Silence is open.** A skipped question, "I don't know" or "you choose" is logged as open and goes under Open with no value.
- **One difference at a time.** Options differ only in what the question asks; everything not yet chosen is drawn the same in each, in plain grey.
- **Pictures over words.** One page per round, each question led by what it looks like, drawn with the product's own content. Use your host's card or question tool if it can show pictures; otherwise write a self-contained HTML file in `design/rounds/` and take answers in chat.
- **Find facts yourself.** Read the repository and open the reference products before asking. Ask the user to confirm what you found, and spend their time on decisions only they can make.

## Talk like a designer

- Ask about the last real time ("when did you last do this, on what?") before asking what they would like.
- Follow a vague word ("clean", "modern") with two pictures that both fit it and ask which they meant.
- Ask why once per pick that matters. Record their words as said.
- When two answers collide (said calm, picked loud), show both and ask which wins.
- Close each round by playing back what you heard in a few lines.

## Steps

1. **Prepare.** Read the repository, any `PRODUCT.md`, `DESIGN.md` and `design/answers.md`, and written design rules the user already keeps. If a `DESIGN.md` exists, show it and ask whether to extend it or replace it. Done when you can state what is already known and what only the user can answer.
2. **Run rounds 1 to 4** with the questions in [questions.md](questions.md). When one answer shapes the next question's options (light or dark before palettes), split the round into two pages. Done when every question is answered or listed as open.
3. **Playback (round 5).** Build a playable preview of the main screen and the core components, at phone width then wide, from logged answers alone. Draw anything unanswered as a plain grey placeholder labelled "open". The user corrects it until they confirm; log each correction and the confirmation. Done when the user has confirmed the preview.
4. **Write** `PRODUCT.md`, `DESIGN.md` and `design/answers.md` from [files.md](files.md).
5. **Audit** with the trace audit in [files.md](files.md), in a fresh agent that did not run the interview where your host has one. Done when every row passes.
6. **Point agents at it** with the agent line in [files.md](files.md). Show the user the files and the audit result.

## After the interview

A later correction is a new answer: add it to `design/answers.md` with `supersedes:` when it replaces one, change the rule to cite it, and run the audit again. Corrections gathered by the `learn-taste` skill go into the same log.
