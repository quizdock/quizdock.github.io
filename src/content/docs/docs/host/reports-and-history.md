---
title: Reports and history
description: Find the results of past QuizDock sessions per quiz, read the results by question and by player, and what tracking and full capture keep.
sidebar:
  order: 15
---

Every archived session of a quiz stays in its history: the leaderboard, the success rate, the results by question and, when you chose so, every answer of every player. This page says where to find them and what each report holds.

## What is kept

What a session keeps depends on choices you make before it starts (see [Start a lobby](/docs/host/start-a-room/)):

| Choice | Default | What it keeps |
|---|---|---|
| **Archive this quiz's results**, when you close the lobby or go **Back to the lobby** from the podium | ticked | The session in **History**. Unticked, nothing is kept. |
| **Keep what was played so far**, when you choose **Stop the quiz…** | ticked | The session in **History**, as interrupted. Unticked, nothing is kept. |
| **Personalised tracking**, in the lobby | on | Each player's rank, score, right answers and streak. Off, only the group's overall results. |
| **Record all answers**, in the lobby | off | Every answer of every player, question by question. |

In open access, personalised tracking is not available: participants have no account, and only the group's results are kept.

A session that ends because the host did not come back, or a quiz stopped with **Keep what was played so far**, is archived as **Interrupted**.

Players see a notice on their phone that says what is recorded about them.

A quiz another host shares, presented without keeping results, keeps nothing whatever these choices: no session, no results, no answers. See [The store](/docs/host/templates-and-community/#present-a-quiz-another-host-shares). A quiz [played alone](/docs/host/start-a-room/#play-a-quiz-alone) keeps nothing either.

## Open a quiz's history

1. Open the quiz in the editor.
2. In **More**, choose **History**.

Once a quiz has been played, **Results**, on its card in **My quizzes**, leads there too. So does **See the results**, on the console, when you close the lobby.

**Session history** lists the archived sessions of this quiz:

- **Date**, with the PIN and the duration;
- **Status**: **Ended**, **Interrupted** or **Archived**, plus **Capture** when every answer was recorded, and **Lobby · {n} quizzes** when the session was one of several quizzes played in a lobby;
- **Participants**;
- **Success**: the share of right answers.

**Sessions**, in the top bar, lists what you played, lobby by lobby: a lobby that played several quizzes is one line, leading to its page with its quizzes and its standings; a quiz played alone leads to its report. **Search a quiz or a lobby** finds one again. Administrators have an instance-wide view in [Statistics](/docs/admin/statistics/).

## A session's report

Open a session to see:

- **Participants**, **Overall success** and **Questions** at the top;
- **Results by question**: for each question, how many **Answers**, the **Success** rate and the **Avg. time**; when a question's hint or 50:50 came during the game, a **Hint** or **50:50** column says when it came, how many answers came after it and the points they lost (and, for the 50:50, how many answers it struck). A question a stopped quiz never reached says **Not played**;
- **Participants**: **Rank**, **Nickname**, **Score**, **Correct**, **Streak** and **Avg. time** for each participant. With personalised tracking off, this table is replaced by "No individual result was recorded for this session".

When the session was played in a lobby with other quizzes, a **Lobby** section lists them and shows the **Lobby standings**, summed over the archived quizzes of the lobby. The lobby standings need personalised tracking in every one of its sessions.

The lobby's card, in that section and on the lobby's page in **Sessions**, offers **Save as a selection**: the lobby's archived quizzes, in order, become a new selection of yours, each one paced by hand. See [Selections](/docs/host/selections/#save-a-lobby-as-a-selection).

## A player's answers

Open a player from the session's **Participants** table. The page sums up their rank, score and right answers. With **Record all answers**, it lists every answer: the **Question**, their **Answer**, whether it was **Correct**, the **Points** and the **Time**. Without it, the page says "Answer details are not available: full capture was not enabled for this session."

## Participant feedback

When **Allow participant feedback** is on in the quiz's settings, players can rate the quiz from 1 to 5 stars at the end, with an optional comment. The settings then show **See all {n} reviews**, which opens the reviews, with a filter by rating. A rating left during another host's game of your shared quiz keeps no nickname: **Reviews** shows it as **Anonymous**.

When the lobby goes on to another quiz, it still offers the card for the quiz just played: "Your feedback on the previous quiz".

## How long results are kept

Archived sessions are kept for 365 days. After that, whoever runs your instance can purge them; nothing is deleted automatically. You cannot delete a single session from the history. See [Privacy and retention](/docs/admin/privacy-and-retention/).

## Questions

### I closed the lobby but the session is not in History. Why?

**Archive this quiz's results** was unticked when the lobby closed or when you went **Back to the lobby**, **Keep what was played so far** was unticked when you stopped the quiz or closed its lobby from the **Open lobbies** page, the quiz was deleted while it was played, or it was another host's quiz, presented without keeping results. None of these can be undone.

If nobody answered a question, no session is kept either, even with archiving ticked. This includes a quiz with no players, or one stopped or closed before anyone answered: there is nothing to report.

### Can I see each player's answers after the game?

Only if **Record all answers** was on before the quiz started. It cannot be turned on afterwards.

### Can I compare two sessions of the same quiz?

Side by side, no. Each session has its own report, and **Session history** shows their success rates in one list. To compare in a spreadsheet, export each session's CSV; see [Export results](/docs/host/export-results/).
