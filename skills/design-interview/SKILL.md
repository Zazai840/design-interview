---
name: design-interview
description: Interview the user like a senior UX and UI designer, then write PRODUCT.md, DESIGN.md and design/ files that hold only their answers, so a builder knows every screen, state and pixel. Use for a new product, a whole redesign, a new screen or flow later, or /design-interview.
---

# Design interview

Sit with the user as a senior product designer would: understand the people and their jobs first, then what the app stands for, then the look, then every screen, then play it back. Write only what they gave you. Their picks and words are the design; your preferences are not part of it. The goal is a project where a builder never fills a gap, because every gap is an answer or is marked open.

## Rules that hold in every round

- **No favourite.** A question about taste marks no option as recommended or "suggested", preselects nothing and praises no pick. Values shape which options appear, never which one is marked. Say which line the options spread along ("quiet to loud"), then wait.
- **References first.** Show what comes from the user's references and the project's current look, then options spread within their values, one labelled "Outside your values", then the newest style, with "None of these" and a field for why. Each option drawn from values says "expresses: ..." with answer ids ([look.md](look.md)).
- **Newest style, labelled.** Each look question adds one option in the platform's current style (named in [look.md](look.md)), labelled with that style and the year. It is one more neutral option.
- **Log every set shown.** As soon as a round is answered, and before the next, write each option's exact values beside the pick and the user's words, as the answer log in [files.md](files.md) sets out. A sitting resumes from the log.
- **Words are not values.** "Greener" or "a bit rounder" is a direction: show candidates for it and log the one they pick.
- **Prompt answers count, once.** A question the user already answered in what they wrote before round 1 is not asked again. It counts as answered only when their own quote names the value and leaves nothing to choose ("accent #1F7A50", "I hate blue"). A direction ("greener"), a vague word, a reference, your inference and "you choose" are not answers: ask them, or log them open. Words you wrote around theirs never count. A partly answered question is asked only for what is left, and every option keeps the part they gave. Never fill a gap from the prompt's mood, the repository or your taste.
- **Silence is open.** A skipped question, "I don't know" or "you choose" is logged as open and listed under Open with no value.
- **One difference at a time.** Options differ only in what the question asks; everything not yet chosen is drawn the same in each, in plain grey.
- **Real content.** Draw every option with the product's own data, including its longest name and its empty first day.
- **Pictures to click.** One page per round, each question led by a picture and answered by a click; typing is optional. Build it from the layout the sitting names, a template in [layouts/](layouts/): copy it to `design/rounds/round-N.html` and replace only its `round` JSON block (questions, options with their exact values and "expresses" lines, and each option's mock or the prototype), never the layout code. Where `lavish-axi` is installed (`command -v lavish-axi`), run `lavish-axi design/rounds/round-N.html` then `lavish-axi poll design/rounds/round-N.html`; Send returns every pick and the user's words in one prompt, shaped like an answer log entry, which you log as [files.md](files.md) sets out. Where it is not, do not download it: run `node <this skill's folder>/host.mjs design/rounds/round-N.html`. It serves the round to this computer only (127.0.0.1), opens the browser, waits for Send, prints the answers in the same shape as `lavish-axi poll` and stops. It waits as long as the user takes, so give the command your longest timeout or run it as a background task that wakes you, and give the user the link it prints in case no browser opened. It needs Node, which `npx skills add` already uses. If Node is missing or the host cannot start, open the file itself: Copy answers puts the same text on the clipboard for the user to paste in chat. Every mock is clickable and annotatable: users pick by clicking an option or a pin and can use the prototype. In Lavish, annotation is Lavish's own box. Without it, the page does the same: the user clicks any part of a mock (or the whole picture), writes a note, sees it marked, and Send or Copy answers carries each note inside that question's `said:` as `[option or screen: part - note]`; log it as part of that answer's `said:` as copied. Use your host's card or question tool only when no page can be opened. The files load nothing from the network.
- **Find facts yourself.** Read the repository and open the reference products before asking. The user confirms what you found with one click and spends their time on decisions only they can make.
- **Floors, not opinions.** Every option drawn passes WCAG 2.2 AA: text contrast, 24 px targets, visible focus, no information by colour alone. When a user's own value fails, show the measured ratio and passing neighbours; they choose.
- **Plain words.** The user may be no designer: name each choice by what it looks like or does.

## Talk like a designer

- Ask about the last real time ("when did you last do this, on what?") before asking what they would like.
- Follow a vague word ("clean", "modern") with two pictures that both fit it and ask which they meant.
- Ask why once per pick that matters. Record their words as said.
- When two answers collide (said calm, picked loud), show both and ask which wins.
- Close each round by playing back what you heard in a few lines.

## Sittings

The interview is thirteen rounds in four sittings of about 30 minutes; a 6-screen app takes about 90 minutes. Each sitting loads only its own file, so the later ones cannot rush the one in front. The user may run them back to back.

| Sitting | Rounds | File |
| --- | --- | --- |
| A. Understand (UX) | 1 People and jobs, 2 Top tasks and measures, 3 Things and map, 4 Flows, 5 Values, 6 Words | [understand.md](understand.md) |
| B. Look (UI) | 7 Feel, 8 Colour and type, 9 Shape and density, 10 Motion and feedback, 11 Icons, imagery and sound | [look.md](look.md) |
| C. Screens | 12 Every screen in every state | [screens.md](screens.md) |
| D. Playback | 13 Clickable flows | [playback.md](playback.md) |

## Steps

1. **Prepare.** Save everything the user wrote before round 1, pasted text included, word for word in `design/answers.md` under `## Prompt`, as [files.md](files.md) sets out. Pick out each question it answers by the rule above and show one list: the question, the user's quote, the value taken. One click confirms; any line can be changed, and a changed line becomes their new words. Log each confirmed line as an answer with a `from prompt:` line before round 1. Then read the repository, any `PRODUCT.md`, `DESIGN.md`, `design/` files and written design rules the user keeps. Ask the user's platform (phone, desktop, web, kiosk or wall screen) and viewing distance. If design files exist, show them and ask whether to extend or replace; skip each round the files already answer, after the user confirms. Skip each question a confirmed prompt answer settles; a round whose questions are all settled is skipped, and its done line is met by those answers. Adding one screen later runs only rounds 12 and 13. On a redesign, run the redesign audit in [slop.md](slop.md): list the slop signs in today's screens and ask the user to keep or drop each. Done when the prompt is saved, the user has confirmed the list, and you can state what is known, what only the user can answer, and which sittings to run.
2. **Sitting A.** Open [understand.md](understand.md) and run it. Done when every question is answered or listed as open.
3. **Sitting B.** Open [look.md](look.md) and run it. Done when every question is answered or listed as open.
4. **Sitting C.** Open [screens.md](screens.md) and run it. Done when the coverage grid in [files.md](files.md) has no blank cell.
5. **Sitting D.** Open [playback.md](playback.md) and run it. Done when the user has done every top task in the prototype and confirmed it.
6. **Write** every project file from [files.md](files.md).
7. **Audit** with the trace audit, the coverage audit and the slop check in [files.md](files.md), in a fresh agent that did not run the interview where your host has one. Done when every row passes.
8. **Point agents at it** with the agent line in [files.md](files.md). Show the user the files and the audit result.

## After the interview

A later correction is a new answer: add it to `design/answers.md` with `supersedes:` when it replaces one, change the rule to cite it, and run the audits again. Corrections gathered by the `learn-taste` skill go into the same log. Sources behind the questions are in [sources.md](sources.md).
