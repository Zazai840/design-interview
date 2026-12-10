# Slop

Slop is the look a screen falls into when nobody decided: stock habits of generated interfaces. This file lists the signs. The interview uses it twice and only ever finds; it never edits a screen and never picks a value.

A sign is a fact about the screen. What to do about it is the user's answer: a value in `DESIGN.md` or a question to them. Name no replacement of your own.

## Signs

Surfaces and colour
- Purple-to-blue or violet-to-pink gradients on backgrounds, cards, buttons or the active nav item
- Gradient text in headings, numbers or the logo
- Coloured glows, glowing pills, shadows tinted with the accent, blurred blobs or colour washes behind content
- Bright or neon borders
- Several near-identical tints of one hue for text
- An accent on so many things that nothing stands out
- Glass cards with a white inner highlight

Type
- Headings at weight 800 or 900
- Uppercase labels with wide tracking
- Many sizes and weights on one screen
- The same figures in mixed formats (`$48,210` beside `$124,860.40`)
- Negative letter spacing on small text
- Italic used for emphasis

Icons
- Emoji as nav icons, status, decoration or inside counts
- Icons in several sizes, strokes or colours, or nudged off their column
- A sparkle for anything AI

Spacing
- Arbitrary values that sit on no scale
- Rows in one list with different heights or gaps
- Groups closer to their neighbours than to their own items
- Sibling cards with uneven padding

Copy
- Greeting headlines ("Welcome back, Sam! 👋")
- Exclamation marks
- Changes with no reference ("+12%!!")
- Wordy placeholders ("Search anything...")
- Hype words: supercharge, seamless, unlock, magic
- Trailing full stops on labels and buttons
- Obviously fake data (`$123,456`, `[X]`)

Components
- Glowing pills for counts, plans, shortcuts or status; "PRO" and "New ✨" badges everywhere
- Every element a full pill
- Charts with rainbow, glowing or pill-shaped bars, or in many shades of the accent
- A sparkline or mini bars on every stat card
- Equal cards in a row, each with the same chart
- A logo that is a gradient tile, a glossy orb or a sparkle

Landing pages
- A pill badge above the headline ("✨ Introducing 2.0")
- A headline that fits any product
- Everything stacked and centred: headline, text, buttons, picture
- Three or more buttons, or chips and avatars under them
- "Trusted by 10,000+ teams", avatar rows or stars with no source
- Parallax or elements floating on scroll
- Feature cards that each carry an emoji, a bold title and a vague line

Visuals
- Glossy 3D blobs, orbs or a purple nebula as the hero
- Stock robots, glowing brains or circuit lines for AI
- Text, buttons or a logo baked into an image
- An image whose edge or black does not match the page
- A picture on every section

Motion
- Pulse, ping or breathing glow on things that are not live
- `transition-all` and hover scaling on cards and buttons
- Bouncy springs and overshoot on simple UI
- Everything flying in from different directions on load
- Animating width, height, top or left

Template look (not slop itself; what a cleaned-up screen falls back to)
- Near-black page, Inter, white text and the old brand colour on one button, on a product whose world is warm or bright
- A headline that would fit another product with the name swapped
- A hero visual that is an empty box or a generic picture
- Every product getting the same layout, type and palette

## Redesign audit (Prepare)

Runs when the user is redesigning a product that already has screens, before round 7.

1. Open the product's real screens, with real data, and list each sign above with the screen where it appears. Say what you saw, never how to fix it.
2. Show the list as one picture per screen with each sign marked, and ask for each sign: **keep** or **drop**.
3. Log the set shown and each pick in `design/answers.md` like any other round. A kept sign is a value the user owns, so `DESIGN.md` may cite it. A dropped sign is a "never" the Look rounds respect when they draw options.
4. Signs the user does not answer are open.

## Slop check (Audit)

Runs after the trace and coverage audits, on the prototype or built screens, against `DESIGN.md`.

1. Look at each built screen and list each sign above found.
2. A sign the user kept (an answer says so) passes. A sign that `DESIGN.md` explicitly allows passes.
3. Any other sign is reported as a row: screen, sign, and which `DESIGN.md` line it contradicts or that it is not covered.
4. A row goes back to the user as a question, or is fixed by changing the screen to match the `DESIGN.md` value it contradicts. Where `DESIGN.md` has no value, ask; never choose one.
