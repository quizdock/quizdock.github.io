---
title: Create a quiz
description: Create a quiz in the QuizDock editor, set its audio and sharing options, add questions and slides, preview it and mark it as ready.
sidebar:
  order: 2
---

A quiz is a list of steps, questions and slides, played in order. This page covers the editor as a whole: the quiz's settings, the list of steps, the question form, the preview and the status that decides whether a quiz can be played.

## Create the quiz

In **Quizzes → My quizzes**, **New quiz** offers:

| Choice | What it does |
|---|---|
| **Blank quiz** | A new draft, below. |
| **From the store…** | Opens **Store**, to copy a quiz from it. See [The store](/docs/host/templates-and-community/). |
| **Import a file…** | A QuizDock bundle, a `quiz.json`, a Kahoot spreadsheet or a QTI package. See [Import a quiz](/docs/host/import-a-quiz/). |

**My quizzes** shows your quizzes as a grid or a list (**Display**). Each one shows its first step, as it will look: its first slide, else its cover, else its first question. Its main action is always at the right: **Present** when it is ready, **Edit** on a draft, **Restore** on an archived one. The icons at its left are **Results**, once it has been played, **Edit**, and **Play alone** (the gamepad) on a ready quiz: see [Play a quiz alone](/docs/host/start-a-room/#play-a-quiz-alone). Hover over one to read its name. Its menu (⋮) holds **Preview**, **History**, **Publish**, **Archive** and **Delete quiz**.

**Search a quiz**, **Status**, **Owner**, **Language** and **Tags** narrow the list, **Sort by** orders it, and **Show all** clears the filters. Drafts stay on top, and archived quizzes are hidden at first. **Owner** and **Language** show only when there is more than one to choose from.

A blank draft is not a blank page: it opens with an intro slide that shows `{title}` and `{description}` on a random gradient, followed by a first multiple-choice question. The intro follows the quiz as you rename it.

The editor header holds the title (edit it in place), the status, the main action and **More** (⋮). The main action, on the right, is what the quiz needs next: **Mark as ready** on a draft, **Present** once it is ready, **Restore** when it is archived. A ready quiz also has **Back to draft** beside its status, and, before **Present**, **Play alone** (the gamepad) and **Publish**: the places where people can find it (see [The store](/docs/host/templates-and-community/#publish-a-quiz)). **More** opens **History**, **Export**, **Export as QTI 3**, **Archive** and **Delete quiz**. Under the title, the description is edited in place too.

## Settings

Next to the description, the quiz's settings are read at a glance. Each one opens **Quiz settings** on its tab:

- **Participant feedback**: **Allow participant feedback** offers a rating panel (1 to 5 stars and an optional comment) at the end of the quiz, every time it is played. It is on for a new quiz. Once reviews come in, **See all {n} reviews** opens them.
- **Theme**: the quiz's look on the big screen and the phones. See [Quiz themes](/docs/host/quiz-themes/).
- **Audio**: **Pause after a media**. When a question's audio or video lasts longer than its timer, the question is stretched to the end of the media plus this pause, so nothing is cut mid-play. 1 second by default. The sound level and who hears the audio are the lobby's; see [Audio and projection](/docs/host/sound-and-projection/).
- **Language**: the language the quiz is written in, any there is: find it by its name, or type its code. **Multilingual** and **Not specified** come first in the list. A new quiz takes the language of your screens. The participants' screens follow the quiz's, unless the lobby picks another; when QuizDock does not speak it, their buttons stay in the instance's language. A new true or false question starts with **True** and **False** in it.
- **Sharing**: where the quiz can be found, with **Publish** to change it, and what a store sorts it by:
  - **Licence**: **CC0 — no conditions**, **CC BY 4.0 — credit the author** or **CC BY-SA 4.0 — credit, share alike**.
  - **Category**, **Audience** and **Difficulty**, each from a short list.
  - **Tags**: optional, up to 3 keywords for the search. Press Enter to add one.

  A store asks for the first four; see [The store](/docs/host/templates-and-community/#publish-a-quiz).

## The quiz's flow

Above the list, **The quiz's flow** draws every step on one line: questions and slides in order, each box as long as the step lasts in automatic mode (**To scale**), or all the same width (**One box per step**). Its header gives the estimated length (**≈ 5 min 44 s in auto mode**) and how many questions and slides the quiz holds. A box shows the step's media and hint at a glance; click it to open the step.

## The editor's columns

On a wide screen the editor shows three columns: the list of steps on the left, the open step's **Preview** and **Timeline** in the centre, and its fields on the right. The fields have two tabs: the step's own (**Question** or **Slide**) and **Element**, the settings of the element picked on the timeline or in the preview. Click a part of the preview, such as the question, an answer or the picture, and the form goes to the field that writes it. On a narrower screen the same parts stack in one column; on a small one, the open step slides over the list.

## The list of steps

**Add a step** opens one dialog, in three parts:

1. **Type**: one of the nine [question types](/docs/host/question-types/), or **Slide**.
2. **Layout**: for a question, where its picture or video goes against the text; for a slide, one of the [slide layouts](/docs/host/slides/#layouts).
3. **Text, optional, editable later**: the question and its explanation, or the slide's texts.

**Create the step** adds it and opens it. Reorder the list by dragging the open step by its handle, or with **Move up** and **Move down** in a step's menu (⋮), which can also delete it. An item that is not complete yet is marked **Unfinished**. A slide is listed by its first heading, its variables filled: the intro slide reads as the quiz's title. The list folds into a narrow rail to give the step more room.

## The question form

Every question has:

- **Type**: one of the nine [question types](/docs/host/question-types/), set when the question is added. **Change…** picks another. Changing the type clears the right answers: tick them again under the new rules. Answers the new type has no room for are removed.
- **Layout**: where the picture or video goes against the text on the big screen: **Below the text**, **Above the text**, **Left of the text**, **Right of the text**, **Behind the text** or **Media alone** (the host reads the question out). **Change…** picks another, even before the media is added.
- **Question**: up to 1000 characters. See [The text fields](#the-text-fields) below.
- The answers, as the type asks for them: **Answer choices**, up to 500 characters each, at most 8; **Pairs to match**, at most 6; **Accepted answers**; or a number.
- **Points**: **Standard**, **Double** or **Fixed (no speed bonus)**. **Scoring** appears for the types that offer a variant. See [Scoring](/docs/host/scoring/).
- **The question's flow**: **Minimum duration (s)**, 5 to 240 seconds — a longer media stretches the question to its end plus the quiz's pause — and **Answer shown for (s)**, 1 to 300 seconds, in automatic mode only (empty: the instance's setting, shown as "auto (5 s)"). A new question lasts 20 seconds, 10 for a true or false, 30 for a text input, 45 for a matching. With an audio or a video, **Start the timer when the media ends** lets everyone hear or watch it before answering.
- **Background**: **The theme’s**, an **Image**, a **Gradient** or a **Colour**, as on a [slide](/docs/host/slides/#background-and-contrast).
- Its **Timeline**, below.

### The timeline

Under the preview, the **Timeline** lays out what happens while the question shows, drawn to scale, on three rows: the **Flow** (reading, answers, the right answer shown), the **Picture channel** and the **Sound channel**. Its name is a menu: **List** shows the same elements as a table, **Timeline** the drawing. A click on the **Flow** row leads to **The question's flow**, above.

**+ Element** opens **Add an element**. A kind the question cannot take is greyed, with the reason:

| Element | What it does |
|---|---|
| **Picture** | Shown the whole time. See [Media](/docs/host/media/). |
| **Video** | Picture and sound, on both channels. |
| **Audio** | The sound channel. |
| **Progressive reveal** | The picture sharpens while the room answers. Needs a picture. |
| **Explanation** | Shown with the right answer, up to 2000 characters. Not for a poll. |
| **Hint** | A clue during the question, for part of its points. See [Hints](/docs/host/hints/). |
| **50:50** | Strikes wrong answers during the question, for part of its points. See [Hints](/docs/host/hints/#5050). |

A question has a picture or a video, not both, and one audio at most; a video carries its own sound. Click an element to set it in the **Element** tab, or remove it with **Remove this element**.

**Reset** ("Back to the defaults: {type}") removes the media, the hint and the 50:50 and puts the durations back to the type's defaults; the explanation stays. **Clear all** takes every element off the step: its media, its hint, its 50:50 and its explanation. Both ask first.

### The text fields

The question, a slide's text and the answer explanation share one editor, with a bar above the field: **Bold** and **Italic**, the two lists, then **Clear formatting** (the eraser), which takes all formatting off the selection. **Markdown** switches to the source, where code can be typed too. The answer choices keep a lighter bar, shown while you type.

The question and a slide's headings and texts take **variables**: `{…}` in the bar lists them and writes the one you pick where the cursor is. The quiz's variables show what they read (`{title}` shows the quiz's title); the lobby's (`{pin}`, `{players}`…) are filled once the quiz is played. The whole list is on [Slides](/docs/host/slides/#variables).

Save a question with **Save** (**Add** for a new one), or with Cmd+S (macOS) or Ctrl+S from any of its fields: the form stays open. Leaving a question with unsaved changes asks first, and offers to save it on the way (**Save and continue**, **Save and close**).

The step's **Preview** shows it as it is being written, on the **Projection** or a **Phone**. For a question, **Moment of the question** picks what it shows: **Reading**, **Answers**, **Hint**, **50:50** or **Answer**. On a narrow screen the preview folds, and **Pin** keeps it at the top while the form scrolls; **Unpin** releases it.

## Preview

**Preview**, in a quiz's menu (⋮), in **My quizzes** or in the editor, opens the quiz in a new tab, as players and the big screen will see it. Choose the **Device** (**Projection** or **Phone**), step with **Previous** and **Next**, use **Show the answer** and **Fullscreen**. **Credits** lists the credits of the quiz's media.

## Draft, ready, archived

| Status | What it means |
|---|---|
| **Draft** | Keeps whatever you save, complete or not. It cannot be played. |
| **Ready** | Can be presented at any time. Every step must be complete. |
| **Archived** | Cannot be presented and leaves the main list (the status filter shows it again). **Restore** brings it back as a draft. |

Archiving asks first, from the editor's **More** or from a quiz's menu in **My quizzes**.

**Mark as ready** needs at least one question and every step complete. When something is missing, a checklist names each step to finish, with **Open** to go to it. A ready quiz offers **Back to draft**, **Present** and **Archive**.

A ready quiz only takes complete questions and slides. To save an unfinished one, the editor offers to move the quiz back to draft first.

## Editing a quiz while it is played

You can edit a quiz while a lobby plays it. Layout and presentation edits (backgrounds, contrast, explanations, slides) reach the lobbies at their next step. Questions and answers stay as they were when the lobby was launched.

A quiz cannot be deleted while a lobby plays it: close the lobby first.

## Questions

### Is there a version history of my quiz?

No. The editor saves your changes; there is no list of earlier versions to restore. **History** in **More** lists the quiz's past sessions, not its versions. If the tab closes or reloads before you save a question or a slide, the same browser recovers your unsaved changes when the form reopens: **Draft restored — your unsaved changes were recovered.** To keep a copy of a given state, use **Export**.

### What happens if two people edit the same quiz?

If two saves arrive at the same time, the second gets **Someone saved at the same time. Try again.** Only the owner edits a quiz; other hosts see a shared quiz read-only.

### Can I keep every answer of every participant?

Yes, on request: turn on **Record all answers** in the lobby, before the quiz starts. It keeps personal data: inform the participants. See [Reports and history](/docs/host/reports-and-history/).
