---
title: Selections
description: Line up QuizDock quizzes in a selection, each with its pace, present it into a lobby in one go, save a lobby as a selection, compare its launches, share it with the other hosts and publish it in the store.
sidebar:
  order: 10
---

A selection is a named list of quizzes, in order, to present into a lobby in one go: after each quiz, the lobby picks the next one. This page covers making a selection, presenting it, saving a lobby as one, sharing it, and publishing it in the store.

## The selections

**Quizzes** has a **Selections** tab, next to **My quizzes**, **Store** and **Themes**. It lists your selections and those other hosts share with you, as cards or a list. **Search the selections**, **Owner**, **Language** (when they have several) and **Sort by** narrow and order it. **Owner** shows once another host shares one with you: it stands on **Me** at first; choose **Everyone** or a host's name to see theirs.

Each selection shows its picture, or its first quizzes fanned out, its number of quizzes ("3 quizzes · 2 playable" when some cannot be played), and its owner when it is another host's. A selection you share carries **Shared**. Its main action is **Present**. The gamepad at the left of **Present** is **Play alone**. On yours, **⋮** holds **Publish** and **Delete**: its quizzes and the results of its launches stay. The other icon opens yours (**Edit**), or, on another host's, makes your own from it (**Create a selection from this**).

## Make a selection

1. Choose **New selection**. It opens, named "New selection".
2. Edit its name in place, up to 60 characters, and a **Description** if you want one: what it is for, who it is for.
3. Choose **Add a quiz**: one of your quizzes, or one shared with you. Each quiz once.

A selection holds at most 50 quizzes. Changes are saved as you make them.

Under **Quizzes, in order**, each line shows the quiz's first step as a small picture, its title, its number of questions, its owner when it is another host's, its pace and **Autostart**. Select a line to set:

| Setting | What it does |
|---|---|
| Pace | **Paced by hand** (the default): you move on yourself. **Automatic pace**: the lobby starts the quiz with **Autoplay** on. |
| **Autostart** | On (the default), the lobby's 30-second countdown starts the quiz, as for any next quiz in a lobby. Off, it waits for **Start the quiz**. |

To reorder, drag a line by its handle, or select it and use the arrows. A line's **⋮** offers **Open the quiz**, **Preview**, the moves, and **Remove from the selection**.

A quiz that cannot be played stays in the list, greyed, with why: "draft: cannot be played", "archived: cannot be played" or "no question: cannot be played". A deleted quiz leaves the list.

### Its language

A selection is in the language of its quizzes, **Multilingual** when they have several. To say another, open **Language**, beside its description. The store finds a selection by it, and by the languages of its quizzes.

### Its picture

A selection is shown by the pictures of its first quizzes. To give it one of its own, open **Picture**, beside its description, then **Choose a picture**. It shows wherever the selection does: in your list, on the home page and in the store. **Remove media** brings the quizzes' pictures back.

## Present a selection

Choose **Present**, on the selection or on its card. The lobby opens on the first quiz that can be played, with its pace. From there it is an ordinary lobby: same console, same choices, same archives. See [Start a lobby](/docs/host/start-a-room/).

After each quiz, going back to the lobby picks the selection's next quiz on its own: the first of the list the lobby has not played yet, with its pace and its **Autostart**. A quiz that cannot be played is skipped. **Change quiz** still picks any other quiz: the selection then goes on where it was, and a quiz you skipped stays next until it is played. Once every quiz is played, the lobby waits for **Choose the quiz**.

In the lobby, the console shows the selection, "Selection: {name} · 2 of 3": its quizzes that can be played, those played ticked, and the next one.

**Present** is unavailable when none of the selection's quizzes can be played.

## Save a lobby as a selection

A lobby you opened from a single quiz can become a selection once it has played a quiz. **Save as a selection** is offered:

- in the console's lobby, and when the lobby closes: every quiz the lobby played, in order, each with the pace it had;
- afterwards, on the lobby's card in **Sessions** and in a session's report: the lobby's archived quizzes, in order, each paced by hand. See [Reports and history](/docs/host/reports-and-history/#a-sessions-report).

The new selection is named after the lobby, and leaves out the quizzes you can no longer read. "Saved as a selection: open it" leads to it.

## Launches

The selection's page lists its **Launches**, newest first: each lobby you opened from it, with its date, its participants, and each quiz's success rate. A launch shows once its results are kept: a quiz closed without **Archive this quiz's results** is not in it. Another host's launch of your shared selection never shows here.

## Share a selection

Under **Sharing**, tick **Share with the other hosts**. They see it among their selections, read-only, and can:

- **Present** it: they play the quizzes they may read, and each one shared with them is played keeping nothing (see [The store](/docs/host/templates-and-community/#present-a-quiz-another-host-shares));
- **Create a selection from this**: their own selection, on the same quizzes. It copies none of them, and nothing links the two afterwards.

Sharing a selection does not share its quizzes: you share each one in its own settings. **Sharing** says how many of its quizzes are not shared: the other hosts do not see them. A selection none of whose quizzes they may read does not show to them at all.

## Publish a selection

**Publish**, the icon beside **Play alone** on the selection's page, or in its **⋮** in the list, asks where people can find it, as for a quiz. Each place has its switch, and nothing is sent before **Done**.

| | Who finds it | What they get |
|---|---|---|
| **Other hosts here** | The other hosts of your instance, among their selections | The selection itself, read-only. The same setting as under **Sharing**. |
| **Solo mode (home page)** | Any visitor of the home page | Its quizzes to play alone, one after the other. The same setting as under **Sharing**. |
| **Local store** | Every host of your instance, in **Store** | A copy of the selection, with its quizzes. |
| **Community store** | The hosts of every instance that reads it | The same, once you have added the file to your collection. |

<img class="dark:sl-hidden" src="/screenshots/publish-selection.png" alt="The Publish window of a selection: a switch for each place, then its quizzes, each ready or with what it still needs" width="1456" height="860" loading="lazy" />
<img class="light:sl-hidden" src="/screenshots/publish-selection.dark.png" alt="The Publish window of a selection: a switch for each place, then its quizzes, each ready or with what it still needs" width="1456" height="860" loading="lazy" />

A selection published in a store says where its quizzes are: it holds no copy of them. So each quiz has to be in a store too, and once you switch one on, the window lists them with what is left to do:

| The quiz | What happens |
|---|---|
| From the store, as you installed it | **Ready**: the selection names the store's quiz. |
| Yours, not in the local store yet | It is published there along with the selection. **Complete** asks for what a store needs, such as the category. |
| Yours, for the community store | It needs a file of its own: **Publish**, on its line, makes it. |
| From the store, then changed by you | You choose: the store's version, or yours, published as a quiz of your own. |
| Another host's | Theirs to publish. Take it out of the selection, or ask them. |

**In the local store**, everything is done when you choose **Done**. If one quiz cannot be published, nothing is.

**In the community store**, **Done** downloads the selection's file and opens a guide: unzip it, and drop the folder in the **selections** folder of your collection. Your own quizzes must be in its **quizzes** folder. See [Publish to the community store](/docs/host/templates-and-community/#publish-to-the-community-store).

**When you change the selection** afterwards, the window says it has changed since it was published: **Done** publishes it again. Its hosts are offered the update; nothing changes on their side without their click.

**To withdraw it**, switch the place off. Its quizzes stay in the store, and the copies already taken are not touched.

## Install a selection from the store

The store lists selections beside the quizzes, marked **Selection**. See [Install a selection](/docs/host/templates-and-community/#install-a-selection).

## Questions

### Does a selection keep a copy of its quizzes?

No. It refers to them: a quiz you edit between two launches is played in its new version. Each archived session keeps its own copy of the quiz as it was played.

### Can a quiz appear twice in a selection?

No, each quiz once. To play a quiz again in the lobby, pick it with **Change quiz**.

### Does a selection set the lobby's choices?

No. **Record all answers**, **Personalised tracking**, participant access, the language of the screens and the audio stay the lobby's, chosen at each launch. A selection only holds what depends on its quizzes: their order, their pace and **Autostart**.

## Play a selection alone

A selection can be played alone, one quiz after the other, on one device.

- **To try it yourself**, choose **Play alone**, the gamepad beside **Present**, in the list or on its page.
- **To offer it to visitors**, open the selection, then **Sharing**, and tick **Solo mode (home page)**. Its card then shows on the home page, under **Play alone**.

The player sees the quizzes, types a nickname once and chooses **Play**. After each quiz they get their score, and **Next quiz** when they are ready. At the end comes the total, with the score of each quiz. Nothing is kept.

Offering a selection lets anyone play your ready quizzes inside it, even those you do not offer by themselves: the setting says how many. Another host's quiz is left out unless they offer it themselves.
