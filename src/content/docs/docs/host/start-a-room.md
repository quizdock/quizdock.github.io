---
title: Start a lobby and run the game
description: Open a QuizDock lobby from a ready quiz, set the lobby options, start the quiz, drive it from the console, chain several quizzes and close the lobby, or play a quiz alone.
sidebar:
  order: 9
---

A lobby is a live game: one PIN, one console for you, one big screen, and the players' phones. This page covers opening a lobby, the choices to make before starting, driving the game, and closing it. It ends with playing a quiz alone, without a lobby.

## Open a lobby

A quiz must be **Ready** to be played. On a draft, the quiz list shows **Edit** instead, and the editor **Mark as ready**.

1. Choose **Present**, on the quiz in **My quizzes** or in the editor, or on a [selection](/docs/host/selections/).
2. In OIDC mode, if the instance allows open access, a **Participant access** dialog asks how participants join:
   - **Accounts required**: each participant signs in. Personal tracking stays available.
   - **Open access**: the PIN and a nickname are enough, no account. No personal tracking.

   Tick **Remember my choice** to skip the question next time; change it later in **My account**, under **Participant access at launch**. The choice holds for as long as the lobby is open. Whether open access is allowed at all is an instance setting: ask whoever runs your instance (see [Settings](/docs/admin/settings/)).
3. The console opens on the lobby, with its PIN and the invitation in its centre. [Invite the players](/docs/host/invite-players/) and open the **Projection window** on the big screen, or [pair a screen on another device](/docs/host/sound-and-projection/#project-from-another-device).

A quiz can be played in several lobbies at the same time.

## The console

- **At the top**: the lobby's name (the pencil renames it while no quiz runs); on the right, the room sound (the projection's **Master** level and mute) and **Lobby settings** (the gear), in four tabs: **Audio**, **Music**, **Sound effects** and **Screens**.
- **Above the stage**: the views **Console**, **Projection** and **Participant**; on the right, **Projection window**, with the button of **Project from another device** beside it.
- **The stage**: in the lobby, the invitation (the QR code, the join address, which opens in a new tab, the PIN, **Share**, the **Invitation address** and where the **Participants** play), then **Before starting**. During the quiz, the current step.
- **The Quiz column**: the quiz's title, every step, and how far the game is. In the lobby, **Change** replaces the quiz.
- **The Participants column**: the PIN, which opens the invitation at any moment, the number of participants, the lock (**Open to newcomers** or **Closed to newcomers**) and the live standings.
- **The bar at the bottom**: **Pause**, **Stop** (its menu holds **Stop the quiz…** and **Close the lobby…**), the phase and who has answered or is ready, the **Autoplay** switch (marked **Auto**), and the action that moves on: **Start the quiz**, **Reveal answer**, **Show the standings**, **Show Q{n}**, **Show the slide** or **Show the podium**.

On a wide screen the two columns stand side by side; on a narrower one they are two tabs of one column. On a phone the console shows one part at a time, picked in the top bar: the lobby, the quiz or the participants.

### Listed on the home page

When the instance lists lobbies (an instance setting, see [Settings](/docs/admin/settings/)), the **Participants** column also shows **Listed** or **Not listed**. A listed lobby appears under **Live lobbies** on the home page, below the PIN, and anyone opening that page joins it in one click; not listed, only the PIN, the link or the QR code lead to it. A lobby opened while listing is on starts listed; switch it at any time, and open home pages follow at once. A lobby closed to newcomers cannot be joined from the list.

## Before starting

The lobby's **Before starting** section is locked while a quiz is played, and changeable again in the lobby before the next one:

- **Record all answers**: keeps each player's answer details, for individual tracking. Off by default. Players are told at the start. Turning it on keeps every answer with its nickname, which is personal data: tell the participants before you play.
- **Personalised tracking**: on by default. On, results are recorded under each participant (archived leaderboard, history). Off, no individual result is kept, only the group's overall results. Unavailable in open access.
- **Let participants pick their display name**, in OIDC mode with accounts: off means the name shown comes from their account. Either way their results stay attached to the account: a chosen name is not anonymity.
- In OIDC mode, a note recalls how participants join: **Accounts required** or **Open access**.
- With media in the quiz, a note on the media sent ahead: the participants' devices receive the next question's image, audio or video a few seconds before it appears, never its text nor its answers.

For a quiz another host shares, **Record all answers** and **Personalised tracking** are greyed: "Another host’s quiz, presented as it is: nothing of it is kept." See [The store](/docs/host/templates-and-community/#present-a-quiz-another-host-shares).

Players see a notice on their phone that matches these choices, such as "Your individual results are not recorded — only the group’s overall results are."

### Default settings

You can choose what your lobbies open with. **Default settings…**, beside **Before starting**, opens **My default lobby settings**: tick the ones your next lobbies should open with, at the values this lobby has, then **Save**. The others open as usual.

- **Participants**: **On site** or **Remote**, the choice ticked ahead on the join form;
- **Display names**, in OIDC mode with accounts: **From their accounts** or **Picked by the participants**;
- **Interface language**: the language of the projection and the phones;
- **Animated transitions**: **On** or **Off**.

A change you make in one lobby stays in it unless you save it here. **My account** shows the same settings under **My default lobby settings**, one by one. Recording the answers, personalised tracking, the lobby's sounds and its music are set in each lobby.

### Lobby settings

**Lobby settings** (the gear) holds what can change at any time, during a quiz too:

- **Audio**, **Music** and **Sound effects**: who hears the audio, the sound level, the music and the effects. See [Audio and projection](/docs/host/sound-and-projection/#lobby-audio).
- **Screens**: **Interface language**, the language of the projection, and of every phone whose player has not picked their own, for the whole lobby. **Each quiz's language** (the default) follows the quiz being played; a language picked here holds for every quiz of the lobby, so a language class can play an English quiz with the interface in its own. The console's **Projection** and **Participant** views show the screens in that language; the rest of your console stays in your own [interface language](/docs/host/language-and-appearance/). **Animated transitions** is here too.

You can also:

- **Rename the lobby**, while no quiz is running (blank gives "{host}'s lobby");
- close it to newcomers with the lock (**Open to newcomers** becomes **Closed to newcomers**): nobody else can join, even with the PIN; those already in come back after a lost connection. This also works during the game;
- turn **Animated transitions** off, in **Lobby settings** → **Screens**, for a slow projector;
- set the lobby's audio; see [Audio and projection](/docs/host/sound-and-projection/).

The lobby counts the players and who is ready ("Ready: 18 / 20 participants"). **Start the quiz** needs at least one player; wait until most are connected.

## Run the game

Each question opens on every device at the same time, after a short reading time (3 seconds by default, an instance setting). During the reading time the answers are not open yet: the clock stands at the question's time, in red, and the time bar runs red stripes. The clock starts counting when the answers open. The server keeps the clock: it opens and closes the answers, and the question closes as soon as every connected player has answered.

- **Autoplay**, a switch: off, you move on yourself; on, the game moves on by itself after each result. The answer stays on screen for the question's **Answer shown for**, the standings for the instance's time (5 seconds by default).
- **Pause** and **Resume**, also with the Space key: during a question, and between steps too when **Autoplay** is on. The clock stands still while paused, and the screens say **Paused**: "The clock stands still". The projection does not dim the question.
- **Reveal answer** closes the question early.
- A question with a [hint](/docs/host/hints/) shows it in the console, with the **Hints** switch and **On the projection**.
- After the reveal, **Show the standings** shows the quiz's leaderboard on every screen; the next action then moves on. There is no standings step after the last question, nor after a poll.
- **−5**, **−1**, **+1**, **+5** seconds adjust the time left during a question.
- The console's answer key is for you only.

When a question's media is still loading on some devices, the console waits for them and shows which ones are late; **Start anyway** goes on without them. The wait is limited (10 seconds by default).

### Look back at a played step

Between steps, or during a question you paused, you can show a played step again on every screen, read-only: nothing is replayed, no points change, and answers are refused meanwhile. In the **Quiz** column, use the arrows (**Look back at the previous step**, **Look at the next played step**) or choose a played step in the list. **Back to live** returns. From a paused question, **Resume** also brings the question back and runs its clock again.

### Participants and live standings

The **Participants** column lists the participants as live standings:

| Column | What it shows |
|---|---|
| **#** | The rank: in this quiz once someone has scored, in the lobby between two quizzes. Before any score, the list is in arrival order. |
| **Participant** | The avatar and the nickname. |
| Ready (✓) | In the lobby, whether the participant is ready. Before a question with media, whether their device has loaded it. |
| Remote (wifi) | Whether the participant plays remotely ("Participating remotely"). |
| **Quiz** | The score in this quiz. |
| **Total** | The score in the lobby, over its quizzes. |

Click a column's header to sort by it, and again to reverse the order. In the lobby, a ready participant's avatar is ringed green. A remote participant's avatar carries a wifi badge, on the console and on the projection's lobby, standings and podium.

To remove a player, choose the bin on their row (**Remove {nickname}**), then **Ban**. The ban lasts from 1 to 1440 minutes, 5 by default; the player cannot come back with that nickname for that time.

## Several quizzes in one lobby

A lobby can play several quizzes in a row. The participants stay in it, and nobody types the PIN again. To prepare the list beforehand, make a [selection](/docs/host/selections/): the lobby then picks each next quiz on its own.

- The podium has the quiz's standings beside it, on the console and the projection; the lobby's from the second quiz.
- At the podium, **Back to the lobby** takes everyone back to the lobby. **Archive this quiz's results** is ticked by default.
- During a quiz, **Stop** → **Stop the quiz…** stops it here and takes everyone back to the lobby. **Keep what was played so far** is ticked by default: the quiz is archived as interrupted and counted in the lobby's standings.
- In the lobby, before the quiz starts, **Change**, at the top of the **Quiz** column, replaces the quiz picked.

For a quiz another host shares, neither box is offered: nothing of it is kept.

Between quizzes, the lobby shows its standings so far, and the console offers **Choose the quiz**. The picker lists your ready quizzes, and the quizzes other hosts share, marked "by {name}, nothing kept"; once the lobby has played one, **Played in this lobby** filters them (**All quizzes**, **Not played yet**, **Already played**). **Open this quiz** brings it into the lobby.

The next quiz starts on its own: after 30 seconds ("Starts in 30 s", on the console and on the projection), or as soon as every connected participant is ready. **Stop the countdown** stops it; the quiz then waits for **Start the quiz**. Meanwhile the projection shows the invitation and, beside it, the lobby's standings. On the phones, the feedback card of the lobby is about the quiz just played: "Your feedback on the previous quiz".

Each quiz scores from zero; **Lobby standings** and the **Lobby podium** add the quizzes up.

## Close the lobby

**Stop** → **Close the lobby…** ends it for good: the PIN is invalidated and the participants are disconnected. During a quiz or at the podium, **Archive this quiz's results** is ticked by default: the leaderboard and statistics then stay available in [History](/docs/host/reports-and-history/).

While a lobby is open, the top bar shows how many are live, on every page. It opens the list of your **Open lobbies**, each leading to its console; **See all lobbies** opens their page, with **Projection**, **Resume** to go back to the console and **Close the lobby…** to end one. When a quiz is being played, **Keep what was played so far** is ticked: untick it to keep nothing.

## If you lose the connection

Close the console by accident, or lose the network, and the game waits for you. After 5 seconds the quiz pauses ("Quiz paused — host disconnected.") and the players see "Waiting for the host…". Come back within 2 minutes, with **Resume** in **Open lobbies**, and the game picks up with the time that was left. After 2 minutes the lobby closes, and what was played is archived as **Interrupted**.

## Play a quiz alone

To practise, or to go through a quiz as its participants will, choose **Play alone**, the gamepad beside **Present**, on a **Ready** quiz: in **My quizzes** or on its page. It works on your own quizzes and on those other hosts share.

The game starts at once on your device, with the whole question on it: no lobby to open, no console, no PIN. It moves on by itself, as with **Autoplay**, and skips the standings. **Leave** stops it. At the end you see your score, with **Play again** and **Back to my quizzes**. If the connection drops, the game waits for 2 minutes.

Nothing is kept: no session in the history, no results, no rating.

### Offer a quiz to visitors

A quiz can also be played alone from the home page, by visitors:

1. Open the quiz. It must be **Ready**: a draft is not listed.
2. Choose **Publish** and switch on **Solo mode (home page)**. It is off by default, and shown only when the instance lists such quizzes, which it does unless whoever runs it chose otherwise (see [Settings](/docs/admin/settings/)).
3. Choose **Done**.

The home page lists these quizzes under **Play alone**, after the [selections](/docs/host/selections/#play-a-selection-alone) and before the sample quizzes when your instance shows them, each with its cover, its number of questions, its length and its language, six at first; **Load more** shows the following ones. A visitor opens one, types a nickname and chooses **Play**. At the end they get their score, **Play again** and **Back to the home page**.

Whoever may join a lobby may play: anyone in local mode; in OIDC mode, people with an account, and everyone when the instance allows open access. These games keep nothing either, so you see neither who played nor their scores.

## Questions

### How many players can join a lobby?

QuizDock sets no cap on players per lobby. The limit is the server's: in a load test on 2026-09-27 (backend on one 2.1 GHz core, simulated players on the same machine over loopback, no media), one lobby of 1500 players kept every answer. See [Real-time](/real-time/) for the conditions and the numbers.

### Can I change "Record all answers" once the quiz has started?

No. The options under **Before starting** are locked while the quiz is played.

### Can players join after the start?

Yes, unless the lobby is **Closed to newcomers**. A player who joins late has no points for the questions already played.
