---
title: Question types
description: The nine QuizDock question types, what each asks of the players, its options in the editor and how it is scored.
sidebar:
  order: 3
---

QuizDock has nine question types. Pick one under **Type** when you choose **Add a step**, or later with **Change…** next to the question's type. This page says what each asks of the players, what you fill in, and how it is scored. The points themselves are on [Scoring](/docs/host/scoring/).

## Summary

| Type | Players | Answers you set | Scoring options |
|---|---|---|---|
| **Multiple choice (single answer)** | pick one | 2 to 8 choices, one correct | right or wrong |
| **Multiple choice (multiple answers)** | tick several, then submit | 2 to 8 choices, at least one correct | **All or nothing**, **Partial credit** |
| **True / False** | pick one | two fixed choices, one correct | right or wrong |
| **Text input** | type an answer | up to 20 accepted answers | **Exact match**, **Tolerate typos** |
| **Numeric** | enter a number | **Target value** and **Tolerance ±** | **Within tolerance**, **Closest answer wins** |
| **Reorder** | put the choices in order, then submit | 2 to 8 choices, each with its place | **All or nothing**, **Partial credit** |
| **Matching** | pair the items of two lists, then submit | 2 to 6 pairs | **Partial credit**, **All or nothing** |
| **Poll** | give an opinion | 2 to 8 choices, none correct | no points |
| **Image choice** | pick one picture, or tick several | 2 or 4 pictures, each with alternative text | right or wrong; with several right pictures, **All or nothing** or **Partial credit** |

Every type except **Poll** takes **Points**: **Standard**, **Double** or **Fixed (no speed bonus)**.

Players see a one-line rule under each question, such as "One correct answer — pick it." or "Type your answer — small typos are forgiven.", so the scoring is never a surprise.

## Colours and marks

Each answer has a colour, fixed by its position: green, red, blue, yellow, purple, orange, pink, teal. It also has a mark, given by the [quiz's theme](/docs/host/quiz-themes/): an icon, a letter or a number. The mark appears wherever the answer does (big screen, phones, reveal), so nobody depends on colour alone. On site, phones show the coloured tiles and the big screen shows the text. See [Accessibility](/accessibility/).

## Multiple choice (single answer)

One correct answer among 2 to 8 choices, each up to 500 characters. Tick **Correct** on the right one. **Add a choice** adds one, up to 8.

Scoring: the right choice earns the points, faster answers earn more, and a streak of right answers adds a bonus.

## Multiple choice (multiple answers)

Several correct answers. Players tick every answer they think is right, then choose **Submit my answer**. Tick at least one choice as **Correct**.

Scoring:

- **All or nothing** (the default): every right answer ticked, and no wrong one.
- **Partial credit**: each right tick earns its share, each wrong tick cancels one. The share never goes below zero.

## True / False

Two fixed choices, **True** and **False**, written in the quiz's language when the app speaks it. Tick the right one. The fastest type to play.

## Text input

Players type their answer. List the spellings you accept under **Accepted answers** (**Add an answer**, up to 20, each up to 200 characters). Case, accents and extra spaces are ignored when comparing.

Scoring:

- **Exact match** (the default): the answer must match one of the accepted answers, once case and accents are set aside.
- **Tolerate typos**: an edit is a letter added, removed or changed. None is forgiven when the accepted answer has up to 3 characters, one up to 5, two beyond.

List the real alternatives (for example "Lisbon" and "Lisboa"); typo tolerance is not a synonym list.

## Numeric

Players enter a number. Set the **Target value** and the **Tolerance ±** (0 for the exact number). Decimals are fine: 3.14, 0.5.

Scoring:

- **Within tolerance** (the default): an answer within ± tolerance of the target counts as right; points scale with speed.
- **Closest answer wins**: scored at the reveal, once every answer is in. An answer within the tolerance earns full points; the others are ranked by distance, equal distances sharing a rank. An answer alone, with no other to be ranked against, is graded by how far off it is. No speed bonus. The reveal shows the closest answers, and each player sees their own rank and distance.

## Reorder

Players put the choices in the right order, by dragging or with **Move up** and **Move down**, then submit. Give each choice its place in the right order; the order in which you list them is the order players first see.

Scoring:

- **All or nothing** (the default): every item in its place.
- **Partial credit**: the share of the items at the right position.

## Matching

Two lists whose items go in pairs: countries and their capitals, words and their translations. Under **Pairs to match**, write each pair side by side; **Add a pair** adds one, from 2 pairs up to 6, each item up to 500 characters. Items are texts, without pictures. Two items of the same list cannot say the same thing, and each item has one match only.

On every phone, on site or remote, both lists show in two columns, the second one mixed. Players tap an item of one list, then the one it goes with: the pair takes the first item's colour and mark, and the next item to pair is selected. A tap on a paired item frees it. **Submit my answer** opens once every pair is made.

The big screen shows both lists while the question runs, the second one without colours. At the reveal, each item stands beside its match, with how many players made the pair ("4 / 5"). Each phone lists the right pairs, marks those the player made, and says what they answered for the others.

Scoring:

- **Partial credit** (the default): each right pair earns its share; a wrong one takes nothing away.
- **All or nothing**: every pair right.

## Poll

Opinion only: no correct answer and no points. Set 2 to 8 choices. At the reveal, the distribution of the answers is shown. A poll leaves the players' streaks untouched.

## Image choice

The answers are pictures: choose **How many** (2 or 4), then a picture for each, with its colour and mark. Each picture needs an **Alternative text**: it is the answer for whoever cannot see it. Pictures are cropped to fill their tile, as the big screen shows them. An image choice has no picture or video of its own (its answers are the pictures), but it can play audio.

Tick the right picture. Turn on **Several right answers** to let players tick every right picture, then submit; it is then scored like a multiple choice, with **All or nothing** or **Partial credit**.

## Questions

### Can I make a question that gives no points?

Use a **Poll** for an opinion question. For a question with a right answer, every type in the editor gives points; **Fixed (no speed bonus)** removes the speed factor. A quiz imported with no-points questions keeps them; saving such a question in the editor gives it **Standard** points.

### Is there a word cloud or open-ended question?

No. Text input compares the answer with the accepted answers; there is no free-text question without a right answer.

### Do players see the question on their phone?

On site, the question and its media are on the big screen; phones show the question's text, a small picture and the answer tiles. A participant who joins as **Remote** gets the whole question on their device. See [Remote participants](/docs/host/remote-participants/).
