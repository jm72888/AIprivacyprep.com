---
name: AIGP Prep
description: A free practice deck for the IAPP AIGP (AI governance) exam
colors:
  canvas: "#ffffff"
  ink: "#1d1f22"
  muted: "#51555c"
  line: "#dfe2e6"
  pick: "#1376b3"
  act: "#1d1f22"
  good: "#17703e"
  bad: "#c42b23"
typography:
  display: "Gabarito (variable): page titles 700, other headings 600, self-hosted"
  text: "Inter (variable), self-hosted"
radius:
  control: "6px"
  choice: "8px"
  card: "12px"
---

# Design system: AIGP Prep

The anti-slop rules here come from the mypromoscore.com project, by way of
`../Leveling guide generator/design-guidelines.md` (copied 2026-11-29). Writing
rules are in `writing-guidelines.md`. Where this site knowingly breaks a rule,
add it to "Exceptions" with the date and reason. Don't quietly break a rule.

## Direction (2026-11-29)

| Line | What it says |
|---|---|
| Product | Free AIGP practice questions with an explanation after every answer, for people studying for the exam |
| Character | Modern, quick, encouraging |
| World | A stack of flashcards in a phone study app: one card on top, the rest waiting underneath |
| Moment | The quiz card, just after you check an answer |
| Signature | The deck. The question is the top card, the cards left in the run peek out underneath and shrink as you go, and a finished card slides off |

**The deck is the only card on the site.** Every other page is flat: sky blue
(`--color-sky`, #c2def6) over the whole page, with a few soft lighter and
darker patches like light falling across it, never fading to white (owner,
2026-11-29), thin rules between rows, no boxes, no tints, no shadows. That's what
keeps the deck special and stops the site sliding into the stacked-cards look.

Directions tried and dropped, so they don't come back:
- "Regulatory Gazette" (paper, serif italics, mono uppercase labels, § marks)
- Cobalt with soft hero glows (Plus Jakarta Sans)
- Graphite and signal orange with petrol blue (warm off-white read as the newer AI default)
- Printed answer sheet with pencil bubbles (owner: too pen and paper, wanted more modern)

## Standing rules

- Start from a reference, not a list of bans. One bold signature; everything else quiet.
- No slop tells: no tinted boxes behind icons or tags, no colored side stripes,
  no glows, no accent-colored headline word, no CTA cards, no stock copy.
- No icons unless one does a job a word can't (owner, 2026-11-29: domain icons removed).
- No pills or badges. Plain text or plain numbers.
- Don't repeat what's already on screen (the stack shows progress, so there's
  no "Question 7 of 20" label or progress bar; screen readers still get it).
- No entrance animations on page load and no arrows that nudge on hover. Motion
  belongs to the deck only.
- Sentence case everywhere. Hierarchy from size, not heavy weights or capitals.

## Colors, named by job

| Token | Job |
|---|---|
| `ink` | Text |
| `muted` | Secondary text (AA on white) |
| `line` | Rules and borders |
| `pick` | Blue. "Your pick" and "where you are": selected answer, ticked domain, active nav and tab. Never decoration |
| `act` | Black. "Do something": main buttons |
| `good` / `bad` | Right and wrong. Scores at or above 70% are `good` |

The blue comes from the color the owner picked in the options round (a bright
printed-form blue), darkened to `#1376b3` so white text on it passes AA.

## Type

- **Gabarito** for headings, big numbers and keycaps. Page titles at 700 with
  tight spacing, other headings at 600.
- **Inter** for everything people read, including question prompts and answers.
- History (owner, 2026-11-29): the owner liked the Sora and Inter pairing on
  drdavidprivacy.com/aigp-accelerator. Since that's another AIGP prep business,
  Sora was swapped for Gabarito, which is close in feel but less common.
- Both SIL Open Font License, self-hosted through `@fontsource-variable`
  (licence files ship inside each package in `node_modules`).
- Base heading styles live in `@layer base` in `index.css`, so Tailwind classes
  on a heading (like the question prompt's `font-sans`) can override them.

## The deck (`src/components/QuestionDeck.tsx`)

- Used on the quiz and as a working sample on the home page.
- Up to two card edges peek out underneath. They disappear on the last card.
- Top line: domain name on the left, "12 questions left" on the right.
- Choices: keycap letter, answer text, thin border. Your pick: blue border and
  blue keycap. After checking: green border on the right answer, red on a wrong
  pick, the rest muted. Labels say "Your pick" or "Correct". No tinted fills.
- Explanation: a plain line ("The answer is D." or "D is right.") then the text.
- Keyboard: A to D (or 1 to 4) picks, Enter checks and moves on. The only hint
  is the Enter keycap on the button (from `sm` up); the letter keycaps on the
  answers already show the keys (owner removed "Pick with A to D", 2026-11-29).
- Buttons sit inside the card, under the answers and above the explanation, so
  the button never moves when the explanation opens (owner, 2026-11-29).
- Motion: the card rises in (280ms) and slides off left with a slight turn
  (200ms). Both are off under reduced motion.
- It's the only element with a shadow (`shadow-card`).

## Pages

- **Home:** site name "AI Governance Professional Prep" ("AIGP Prep" on
  phones). A large centered headline, "Study for the AIGP exam, free". Below
  it, "Start practicing immediately" on the left (question count, feedback
  line, no sign-up, button) and the sample question on the right (owner,
  2026-11-29). Then costs (sourced from the IAPP store, with the check date in
  the copy).
- **Practice:** the five domains as a checklist (Setup was merged in, and
  `/quiz/:certId/setup` redirects here). A bar pinned to the bottom shows the
  question count and "Start practice". Plain words only: no card-game
  language like "deal" in the interface (owner, 2026-11-29).
- **Results:** one line, "3 of 8 correct", with the percentage at the right in
  green or red (owner, 2026-11-29: no oversized score). Then a headline naming
  the weakest domain with a button to practice just that, then a row per
  domain with a bar marked and labeled at 25%, 50% and 75%.
- **History:** one row per run: domains, date, score, percentage.
- **Developments:** plain text tabs to filter by category. Hidden for now
  (owner, 2026-11-29): no nav tab, no links or news section on Home. The
  page and route still exist at `/developments`.

## Tab icon

`public/favicon.svg`: black "AI" on a slightly rounded square in the page's
sky blue, with a pale highlight in the top-left corner (owner, 2026-11-29).
The letters are drawn as shapes, not typed text, so they look the same in
every browser.

## Exceptions

| Date | Rule | Exception | Why |
|---|---|---|---|
| 2026-11-29 | Mypromoscore list warns against cards | The quiz deck is a card stack | It's the signature the owner chose. Held to one place only |
| 2026-11-29 | "No sticky blurred bars" habit | Practice has a pinned bottom bar (solid, not blurred) | Keeps the start button in reach below a long list |
| 2026-11-29 | Flat surface, no color wash | Sky blue page with soft light and dark patches (radial gradients) | Owner asked for a lighting effect with more personality. Patches stay subtle, no white, no glow around content. `muted` darkened to #51555c so it passes AA on the blue |
| 2026-11-29 | (was) sticky header | Header is transparent and scrolls away | A solid sticky header would cut a white strip through the sky |
| 2026-11-29 | Headings at weight 400 to 500 | Gabarito at 600 (700 for page titles) | Owner chose the bold geometric look, which needs the weight. Still no capitals or colored headline words |
