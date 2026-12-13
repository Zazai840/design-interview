# Sitting C: Screens

Every screen the map names gets an answer in every state, at every size and for every interaction. The coverage grid in [files.md](files.md) is the checklist; the sitting ends when no cell is blank.

Layout: Pinned prototype ([layouts/pins.html](layouts/pins.html)): the screen as a clickable prototype, with a numbered pin on the part each question changes.

## Patterns

Group screens that work alike (overview, list, detail, form, settings, empty or error page). Run round 12 once per pattern with its first screen drawn in full, then show every other screen of the pattern with its own content and ask the user to confirm the pattern and name what differs. Each screen's pattern is the user's answer. A screen differs only where the user says so; the rest is the pattern's answer.

## 12. Per screen or pattern

Draw with the logged look answers and real content. Ask in this order:

1. **Goal and main action.** The user's goal on this screen and its one primary action. Every other action is secondary and shown as such.
2. **Content order.** Show the elements in two or three orders; the user picks, or drags to their own.
3. **States.** Draw each and take an answer: ideal, first use, no results, loading, partial (some data missing), error, offline, done, no access. A state that cannot occur is marked "n/a" with the user's reason.
4. **Sizes.** The same screen at phone, tablet and wide, plus the longest content and the user's largest text setting. State what moves, stacks or hides at each.
5. **Interaction.** Press, hover and focus on each control; the order keyboard focus travels; shortcuts; the keyboard way to do anything done by drag; where each step lands next.
6. **Errors and recovery.** For each failure point from the flows, the message, the way forward and what is kept.

Done when every state of this screen or pattern has an answer id, "n/a" with a reason, or is listed open.

Close with the grid shown to the user: every cell an answer id or open.
