# Design

The visual world of the new analytika.no, built in rounds 16-21 and fixed in `tools/site/src/site.css`. Source of truth for tokens is that file; this note says what they are for.

## World
A Swiss page: white, black ink, one grotesque (Hanken Grotesk 500 and 700, self-hosted, inlined in the stylesheet), an 8-column grid of 162 px columns at 1440 (6 on a phone) with 16 px gaps and margins, and one 1 px vertical hairline on the right edge of column 3. The firm's own colours appear as the five areas, never as decoration. The one photograph is the fjord of the old front page; it is used on the front (full screen, dissolving into the page as you scroll) and as two quiet cuts on Join us and About us.

## Tokens
- **Surfaces:** `--bg` white (black in a dark scheme), `--ink` black, `--paper` #F1F1F1 for squares and portraits, `--line` ink at 16% for hairlines.
- **The five areas** (each is a page colour, a square, a figure): Actuary marine `#1E3363` (ink `#F4F7FB`), Pricing brand blue `#1B92D0` (ink black), Data platforms grey `#B9C4CF` (ink black), Consulting pink `#F2B6C6` (ink black), Business development brown `#5A3424` (ink `#F6EADD`). An area page sets `data-area` on `<html>`; everything else follows `--bg` and `--ink`.
- **Type:** display 90 px at 1440 (6.25 vw below, 11.4 vw on a phone), 700, leading .9, tracking -.035em, never wrapped on desktop; lead 24 px 500; text 16-17 px 500 at 62 characters; small 14 px. Numerals in the clock are tabular.
- **Motion** (one grammar): lines condense out of a blur (CSS blur then an SVG alpha threshold), rules draw down, the mark grows from a rectangle into the triangle and breaks into its dots, the fjord dissolves into white on scroll (scroll-driven animations, with a static fallback), an area link opens its colour as a circle from the click (cross-document view transition). Letters roll on hover. Everything stops under reduced motion and runs only on screen.
- **Browser surfaces:** thin scrollbar in the ink colour, selection in ink on paper, focus rings in the current colour, `color-scheme` and `theme-color` per page.

## Rules the pages keep
No eyebrows above headings, no section numbers, no cards of icon plus text, no coloured side borders, no glass, no gradient text, no shadows. People are equals: no titles, no groups. Nothing is claimed that is not a fact on hand: no customer is named, no number is invented, the four products have names and no descriptions yet.

## Parts that come from the rounds
Round 16: the falling ball (the Galton board) for Analytika Ventures. Round 17-18: the area colours as columns of colour. Round 19: the halftone portraits laid out by a relaxation, and the people as circles. Round 20: the grid with one rule, the staggered statements, the letter roll, the ring of cards (Insights), the roles table with the wipe preview, the clock with a portrait between its numbers, the two halves of the name that become one word.
